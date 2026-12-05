import type { ExamData } from '../../../types/exam.ts';
import { EXAM_01_EXPLANATIONS } from './explanations.ts';
import { EXAM_01_SECTIONS } from './questions.ts';
import {
  EXAM_01_GRAMMAR,
  EXAM_01_READING_FLOWS,
  EXAM_01_VOCABULARY,
  EXAM_01_VOCAB_EXERCISES,
} from './studyPack.ts';

/**
 * Đề số 01: Đề thi thử HSG lớp 12 năm học 2025 – 2026
 * Sở GD & ĐT Bắc Ninh — Trường THPT Hoàng Quốc Việt
 * File nghe gốc: /assets/aistudio/FILE_NGHE_5fb1226d.mp3
 */
export const EXAM_01: ExamData = {
  id: 'de-01-hqv-2025',
  title: 'Đề số 01 – HSG Anh 12 THPT Hoàng Quốc Việt (Bắc Ninh 2025–2026)',
  shortTitle: 'Đề 1',
  subtitle: 'Sở GD & ĐT Bắc Ninh · 80 câu trắc nghiệm · Listening (16 câu) & Reading/Use of English (64 câu)',
  durationMinutes: 90,
  totalQuestions: 80,
  listeningCount: 16,
  readingCount: 64,
  audioUrl: '/assets/aistudio/FILE_NGHE_5fb1226d.mp3',
  hasOfficialTranscript: false,
  answerKeyNote:
    'Đáp án và giải thích chi tiết được biên soạn chuẩn C2 Cambridge dựa trên đúng đề PDF và file nghe gốc giáo viên cung cấp (chưa kèm bản đáp án gốc và transcript rời từ giáo viên).',
  sections: EXAM_01_SECTIONS,
  explanations: EXAM_01_EXPLANATIONS,
  vocabulary: EXAM_01_VOCABULARY,
  vocabExercises: EXAM_01_VOCAB_EXERCISES,
  grammar: EXAM_01_GRAMMAR,
  readingFlows: EXAM_01_READING_FLOWS,
};
