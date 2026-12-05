import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

/**
 * Địa chỉ Google Apps Script cố định (allowlist trên server để tránh SSRF).
 */
const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyy0ru3B9kszCYy9imo0iqkRQLoTwnI_QOJorwBs6R3HKiPq8SIgZI2kefhxVyL4tCb/exec';

const ALLOWED_REDIRECT_HOSTS = new Set<string>([
  'script.google.com',
  'script.googleusercontent.com',
]);

const SUBMISSION_ID_REGEX = /^[a-zA-Z0-9_-]{6,80}$/;

interface SubmitForwardOutcome {
  ok: boolean;
  statusCode: number;
  errorCode?: string;
  message: string;
  alreadySent?: boolean;
}

// Chống gửi trùng theo submissionId trên server
const confirmedSubmissionIds = new Set<string>();
const inflightSubmissions = new Map<string, Promise<SubmitForwardOutcome>>();

function trimSetIfTooLarge(set: Set<string>, max = 2000) {
  if (set.size <= max) return;
  const first = set.values().next().value;
  if (first !== undefined) set.delete(first);
}

async function forwardToAppsScript(
  submissionId: string,
  name: string,
  studentClass: string,
  result: string,
): Promise<SubmitForwardOutcome> {
  const params = new URLSearchParams();
  params.set('name', name);
  params.set('class', studentClass);
  params.set('result', result);
  const encodedBody = params.toString();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    let currentUrl = APPS_SCRIPT_URL;
    let method: 'POST' | 'GET' = 'POST';
    let response: Response | null = null;

    // Theo dõi chuyển hướng tối đa 6 bước (Google Apps Script luôn trả 302 sau doPost sang script.googleusercontent.com)
    for (let hop = 0; hop < 6; hop++) {
      const headers: Record<string, string> = {
        Accept: 'text/plain, application/json, */*',
      };
      if (method === 'POST') {
        headers['Content-Type'] = 'application/x-www-form-urlencoded;charset=UTF-8';
      }

      response = await fetch(currentUrl, {
        method,
        headers,
        body: method === 'POST' ? encodedBody : undefined,
        redirect: 'manual',
        signal: controller.signal,
      });

      if (
        response.status === 301 ||
        response.status === 302 ||
        response.status === 303 ||
        response.status === 307 ||
        response.status === 308
      ) {
        const location = response.headers.get('location');
        if (!location) break;

        const nextUrl = new URL(location, currentUrl);
        if (nextUrl.protocol !== 'https:' || !ALLOWED_REDIRECT_HOSTS.has(nextUrl.hostname)) {
          return {
            ok: false,
            statusCode: 502,
            errorCode: 'UNEXPECTED_REDIRECT',
            message: `Google Apps Script chuyển hướng tới trang đăng nhập hoặc miền không hợp lệ (${nextUrl.hostname}). Giáo viên cần kiểm tra quyền triển khai Web App là "Anyone / Bất kỳ ai".`,
          };
        }

        currentUrl = nextUrl.toString();
        if (response.status === 301 || response.status === 302 || response.status === 303) {
          method = 'GET';
        }
        continue;
      }

      break;
    }

    if (!response) {
      return {
        ok: false,
        statusCode: 502,
        errorCode: 'NO_RESPONSE',
        message: 'Không nhận được phản hồi từ Google Apps Script.',
      };
    }

    const rawText = await response.text();
    const trimmed = rawText.replace(/^\uFEFF/, '').trim();
    const isHtmlPage = /^<!doctype\s+html|^<html\b/i.test(trimmed);
    const isSuccessBody =
      !isHtmlPage &&
      (trimmed === 'OK' ||
        trimmed === 'Bài của em đã được nộp thành công! Cô sẽ kiểm tra sớm.' ||
        /đã được nộp thành công/i.test(trimmed));

    if (response.ok && isSuccessBody) {
      trimSetIfTooLarge(confirmedSubmissionIds);
      confirmedSubmissionIds.add(submissionId);
      return {
        ok: true,
        statusCode: response.status,
        message: 'Đã gửi thành công',
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        statusCode: response.status,
        errorCode: `HTTP_${response.status}`,
        message: `Máy chủ nhận bài trả về mã lỗi HTTP ${response.status}.`,
      };
    }

    const preview = trimmed.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    return {
      ok: false,
      statusCode: response.status,
      errorCode: 'INVALID_RESPONSE',
      message: `Hệ thống nhận bài trả về phản hồi không hợp lệ (nhận được: "${preview || 'trống'}").`,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      statusCode: isAbort ? 504 : 502,
      errorCode: isAbort ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: isAbort
        ? 'Quá thời gian kết nối (20 giây). Mạng có thể đang yếu, em hãy bấm "Gửi lại".'
        : 'Không kết nối được tới máy chủ nhận bài. Em hãy kiểm tra mạng và bấm "Gửi lại".',
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Phục vụ file tĩnh (bao gồm file nghe MP3 với đầy đủ HTTP Range để tua mượt)
  app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  /**
   * Proxy gửi kết quả bài làm của học sinh sang Google Apps Script:
   * - POST application/x-www-form-urlencoded, đi theo chuyển hướng (redirect: 'follow')
   * - Đúng 3 trường: name, class, result
   * - Chỉ trả về ok: true khi phản hồi trim() === 'OK'
   * - Chống gửi trùng bằng submissionId
   */
  app.post('/api/submit-result', async (req, res) => {
    const body = req.body as {
      submissionId?: unknown;
      name?: unknown;
      class?: unknown;
      result?: unknown;
    };

    const submissionId = typeof body.submissionId === 'string' ? body.submissionId.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const studentClass = typeof body.class === 'string' ? body.class.trim() : '';
    const result = typeof body.result === 'string' ? body.result.trim() : '';

    if (!SUBMISSION_ID_REGEX.test(submissionId)) {
      res.status(400).json({
        ok: false,
        statusCode: 400,
        errorCode: 'INVALID_SUBMISSION_ID',
        message: 'Mã lượt nộp bài không hợp lệ.',
      });
      return;
    }

    if (!name || name.length > 100) {
      res.status(400).json({
        ok: false,
        statusCode: 400,
        errorCode: 'INVALID_NAME',
        message: 'Tên học sinh không hợp lệ (1–100 ký tự).',
      });
      return;
    }

    if (!studentClass || studentClass.length > 40) {
      res.status(400).json({
        ok: false,
        statusCode: 400,
        errorCode: 'INVALID_CLASS',
        message: 'Tên lớp không hợp lệ (1–40 ký tự).',
      });
      return;
    }

    if (!result || result.length > 600) {
      res.status(400).json({
        ok: false,
        statusCode: 400,
        errorCode: 'INVALID_RESULT',
        message: 'Chuỗi kết quả bài làm không hợp lệ.',
      });
      return;
    }

    // Đã gửi thành công trước đó -> trả về thành công luôn, tuyệt đối không gửi trùng
    if (confirmedSubmissionIds.has(submissionId)) {
      res.json({
        ok: true,
        statusCode: 200,
        alreadySent: true,
        message: 'Đã gửi thành công',
      });
      return;
    }

    // Nếu cùng submissionId đang có request dở dang -> đợi cùng promise đó, không gửi 2 lần
    let promise = inflightSubmissions.get(submissionId);
    if (!promise) {
      promise = forwardToAppsScript(submissionId, name, studentClass, result).finally(() => {
        inflightSubmissions.delete(submissionId);
      });
      inflightSubmissions.set(submissionId, promise);
    }

    const outcome = await promise;
    if (outcome.ok) {
      res.json(outcome);
    } else {
      res.status(502).json(outcome);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Anh's Corner server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
