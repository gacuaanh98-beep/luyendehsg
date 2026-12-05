import type {
  ExamData,
  ExamDraft,
  OptionKey,
  QuestionGradeResult,
  SectionScore,
  SubmissionResult,
} from '../types/exam.ts';

function generateSubmissionCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'HSG-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function generateSubmissionId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `sub_${Date.now()}_${rand}`;
}

/**
 * Chấm bài ngay trên trình duyệt bằng dữ liệu đáp án lưu sẵn trong app,
 * đảm bảo học sinh luôn xem được đầy đủ 5 tab ôn tập ngay cả khi mạng yếu hoặc gửi kết quả bị lỗi.
 */
export function gradeExamLocally(exam: ExamData, draft: ExamDraft): SubmissionResult {
  const now = Date.now();
  const elapsedMs = Math.max(60_000, now - draft.startedAt);
  const elapsedMinutes = Math.min(exam.durationMinutes, Math.max(1, Math.round(elapsedMs / 60_000)));

  const questionResults: QuestionGradeResult[] = [];
  const sectionScores: SectionScore[] = [];
  let totalScore = 0;

  for (const section of exam.sections) {
    let secCorrect = 0;
    let secAnswered = 0;
    let secTotal = 0;

    for (const group of section.groups) {
      for (const q of group.questions) {
        secTotal++;
        const studentAnswer: OptionKey | '' = draft.answers[String(q.number)] ?? '';
        if (studentAnswer) secAnswered++;

        const explanation = exam.explanations[q.number];
        const correctAnswer: OptionKey = explanation ? explanation.correctAnswer : 'A';
        const isCorrect = studentAnswer === correctAnswer;
        if (isCorrect) {
          secCorrect++;
          totalScore++;
        }

        questionResults.push({
          number: q.number,
          sectionId: section.id,
          studentAnswer,
          correctAnswer,
          isCorrect,
        });
      }
    }

    sectionScores.push({
      sectionId: section.id,
      title: section.title,
      correct: secCorrect,
      total: secTotal,
      answered: secAnswered,
      unanswered: secTotal - secAnswered,
    });
  }

  const submissionCode = generateSubmissionCode();
  const submissionId = generateSubmissionId();

  const sectionParts = sectionScores.map((s) => `${s.title} ${s.correct}/${s.total}`);
  const resultString = [
    exam.shortTitle,
    `Tổng ${totalScore}/${exam.totalQuestions}`,
    ...sectionParts,
    `Thời gian ${elapsedMinutes} phút`,
    `Mã bài ${submissionCode}`,
  ].join(' | ');

  return {
    submissionId,
    submissionCode,
    examId: exam.id,
    examTitle: exam.title,
    examShortTitle: exam.shortTitle,
    studentName: draft.studentName.trim(),
    studentClass: draft.studentClass.trim(),
    submittedAt: new Date(now).toISOString(),
    elapsedMinutes,
    totalScore,
    totalQuestions: exam.totalQuestions,
    sectionScores,
    questionResults,
    resultString,
    appsScriptStatus: 'sending',
  };
}

export interface ServerSubmitResponse {
  ok: boolean;
  statusCode: number;
  errorCode?: string;
  message: string;
  alreadySent?: boolean;
}

/**
 * Gửi kết quả qua server của ứng dụng (/api/submit-result).
 * Server sẽ gửi POST application/x-www-form-urlencoded (đi theo chuyển hướng) sang Google Apps Script
 * với đúng 3 trường (name, class, result) và chỉ trả ok: true khi phản hồi là "OK".
 */
export async function sendResultViaServer(submission: SubmissionResult): Promise<ServerSubmitResponse> {
  try {
    const response = await fetch('/api/submit-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submissionId: submission.submissionId,
        name: submission.studentName,
        class: submission.studentClass,
        result: submission.resultString,
      }),
    });

    const data = (await response.json().catch(() => null)) as Partial<ServerSubmitResponse> | null;
    if (response.ok && data?.ok === true) {
      return {
        ok: true,
        statusCode: data.statusCode ?? response.status,
        message: data.message || 'Đã gửi thành công',
        alreadySent: data.alreadySent,
      };
    }

    return {
      ok: false,
      statusCode: data?.statusCode ?? response.status,
      errorCode: data?.errorCode || `HTTP_${response.status}`,
      message: data?.message || `Gửi bài chưa thành công (mã lỗi HTTP ${response.status}).`,
    };
  } catch {
    return {
      ok: false,
      statusCode: 0,
      errorCode: 'CLIENT_NETWORK_ERROR',
      message: 'Mất kết nối mạng khi gửi bài lên máy chủ. Bài làm của em vẫn được giữ nguyên, hãy bấm "Gửi lại".',
    };
  }
}
