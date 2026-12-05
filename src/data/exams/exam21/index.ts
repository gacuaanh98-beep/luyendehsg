import type { ExamData } from '../../../types/exam.ts';
import { EXAM_21_EXPLANATIONS, EXAM_21_TRANSCRIPTS } from './explanations.ts';
import { EXAM_21_SECTIONS } from './questions.ts';
import {
  EXAM_21_GRAMMAR,
  EXAM_21_READING_FLOWS,
  EXAM_21_VOCABULARY,
  EXAM_21_VOCAB_EXERCISES,
} from './studyPack.ts';

/**
 * Đề số 21: Đề khảo sát chất lượng bồi dưỡng thi chọn HSG cấp tỉnh năm học 2026 – 2027
 * Sở GD&ĐT Bắc Ninh — Cụm trường THPT TT1-QV1-LVT (Mã đề: 6010)
 * File nghe gốc: /assets/aistudio/FILE_NGHE_119bdda7.mp3
 */
export const EXAM_21: ExamData = {
  id: 'de-21-bn-tt1-qv1-lvt-2026',
  title: 'Đề số 21 – HSG Anh 12 Cụm trường THPT TT1-QV1-LVT (Bắc Ninh 2026–2027)',
  shortTitle: 'Đề 21',
  subtitle:
    'Sở GD&ĐT Bắc Ninh · Mã đề 6010 · 80 câu trắc nghiệm · Listening (16 câu) & Reading/Use of English (64 câu)',
  durationMinutes: 90,
  totalQuestions: 80,
  listeningCount: 16,
  readingCount: 64,
  audioUrl: '/assets/aistudio/FILE_NGHE_119bdda7.mp3',
  hasOfficialTranscript: true,
  answerKeyNote:
    'Đáp án chính thức, giải thích chi tiết và đầy đủ transcript phần Listening (Part 1 & Part 2) đúng theo bộ đề & đáp án giáo viên cung cấp (Mã đề 6010).',
  listeningTranscripts: EXAM_21_TRANSCRIPTS,
  sections: EXAM_21_SECTIONS,
  explanations: EXAM_21_EXPLANATIONS,
  vocabulary: EXAM_21_VOCABULARY,
  vocabExercises: EXAM_21_VOCAB_EXERCISES,
  grammar: EXAM_21_GRAMMAR,
  readingFlows: EXAM_21_READING_FLOWS,
};
