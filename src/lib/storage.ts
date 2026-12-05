import type { ExamDraft, SubmissionResult } from '../types/exam.ts';

const DRAFT_KEY = 'anhs_corner_hsg_draft_v2';
const LAST_SUBMISSION_KEY = 'anhs_corner_hsg_last_submission_v2';
const PROFILE_KEY = 'anhs_corner_hsg_profile_v2';
const FONT_SIZE_KEY = 'anhs_corner_hsg_font_size_v1';

export function saveExamDraft(draft: ExamDraft): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Bỏ qua nếu bộ nhớ trình duyệt bị giới hạn
  }
}

export function loadExamDraft(): ExamDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamDraft;
    if (!parsed?.examId || !parsed?.studentName || !parsed?.endAt) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearExamDraft(): void {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // ignore
  }
}

export function saveLastSubmission(result: SubmissionResult): void {
  try {
    localStorage.setItem(LAST_SUBMISSION_KEY, JSON.stringify(result));
  } catch {
    // ignore
  }
}

export function loadLastSubmission(): SubmissionResult | null {
  try {
    const raw = localStorage.getItem(LAST_SUBMISSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SubmissionResult;
    if (!parsed?.submissionId || !parsed?.examId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearLastSubmission(): void {
  try {
    localStorage.removeItem(LAST_SUBMISSION_KEY);
  } catch {
    // ignore
  }
}

export function saveStudentProfile(name: string, studentClass: string): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, studentClass }));
  } catch {
    // ignore
  }
}

export function loadStudentProfile(): { name: string; studentClass: string } {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return { name: '', studentClass: '' };
    const parsed = JSON.parse(raw) as { name?: string; studentClass?: string };
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      studentClass: typeof parsed.studentClass === 'string' ? parsed.studentClass : '',
    };
  } catch {
    return { name: '', studentClass: '' };
  }
}

export function loadExamFontSize(): number {
  try {
    const raw = localStorage.getItem(FONT_SIZE_KEY);
    if (!raw) return 16;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 16;
    return Math.max(14, Math.min(22, Math.round(n)));
  } catch {
    return 16;
  }
}

export function saveExamFontSize(sizePx: number): void {
  try {
    localStorage.setItem(FONT_SIZE_KEY, String(sizePx));
  } catch {
    // ignore
  }
}
