import type { ExamData } from '../../types/exam.ts';
import { EXAM_01 } from './exam01/index.ts';
import { EXAM_21 } from './exam21/index.ts';

/**
 * Danh sách tất cả các đề HSG có sẵn trong ứng dụng.
 * Khi thêm đề mới, chỉ cần tạo thêm thư mục đề và đưa vào mảng EXAMS bên dưới.
 */
export const EXAMS: ExamData[] = [EXAM_01, EXAM_21];

export function getExamById(id: string): ExamData | undefined {
  return EXAMS.find((exam) => exam.id === id);
}
