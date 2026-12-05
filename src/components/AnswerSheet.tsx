import { useState } from 'react';
import { Flag } from 'lucide-react';
import type { ExamData, OptionKey } from '../types/exam.ts';

const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D'];

interface AnswerSheetProps {
  exam: ExamData;
  answers: Record<string, OptionKey>;
  flagged: number[];
  activeQuestion: number | null;
  compact?: boolean;
  onSelectAnswer: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onJumpToQuestion: (questionNumber: number) => void;
}

type SheetFilter = 'all' | 'unanswered' | 'flagged';

/**
 * Phiếu đáp án 80 câu:
 * - Tối ưu siêu gọn cho cột phải 18% (< 20%) trên màn hình >= 1024px (không bị tràn ngang).
 * - Đồng thời dùng làm nội dung ngăn kéo dưới trên điện thoại.
 * - Bấm số câu chuyển ngay đến phần/bài và câu hỏi tương ứng; đáp án đồng bộ 2 chiều.
 */
export function AnswerSheet({
  exam,
  answers,
  flagged,
  activeQuestion,
  compact = false,
  onSelectAnswer,
  onToggleFlag,
  onJumpToQuestion,
}: AnswerSheetProps) {
  const [filter, setFilter] = useState<SheetFilter>('all');

  const flaggedSet = new Set(flagged);
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = exam.totalQuestions - answeredCount;

  return (
    <div className="flex flex-col h-full bg-[#FFFDF9]">
      {/* Thanh tóm tắt + lọc nhanh */}
      <div className="px-2.5 py-2.5 border-b border-[#E6D5BE] bg-[#FAF3E8] shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-1">
          <p className="font-bold text-xs text-[#2B2118] truncate">Phiếu đáp án</p>
          <span className="font-mono text-xs font-bold tabular-nums text-[#C85A32]">
            {answeredCount}/{exam.totalQuestions}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`py-1 px-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === 'all'
                ? 'bg-[#2B2118] text-white'
                : 'bg-[#FFFDF9] text-[#6B5847] border border-[#E6D5BE] hover:bg-[#F5EBDC]'
            }`}
          >
            Tất cả
          </button>
          <button
            type="button"
            onClick={() => setFilter('unanswered')}
            className={`py-1 px-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === 'unanswered'
                ? 'bg-[#C85A32] text-white'
                : 'bg-[#FFFDF9] text-[#6B5847] border border-[#E6D5BE] hover:bg-[#F5EBDC]'
            }`}
          >
            Trống ({unansweredCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('flagged')}
            className={`py-1 px-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === 'flagged'
                ? 'bg-[#D97706] text-white'
                : 'bg-[#FFFDF9] text-[#6B5847] border border-[#E6D5BE] hover:bg-[#F5EBDC]'
            }`}
          >
            Ghim ({flagged.length})
          </button>
        </div>
      </div>

      {/* Danh sách 80 câu cuộn độc lập */}
      <div className="flex-1 overflow-y-auto warm-scroll px-2 py-2 space-y-3">
        {exam.sections.map((section) => {
          const allQuestions = section.groups.flatMap((g) => g.questions);
          const visibleQuestions = allQuestions.filter((q) => {
            const ans = answers[String(q.number)];
            if (filter === 'unanswered') return !ans;
            if (filter === 'flagged') return flaggedSet.has(q.number);
            return true;
          });

          if (visibleQuestions.length === 0) return null;

          return (
            <div key={section.id} className="space-y-1">
              <div className="sticky top-0 z-10 bg-[#FFFDF9]/95 py-1 px-1 border-b border-[#EFE3D0] flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#8C7762] truncate">
                  {section.id === 'listening' ? 'Listening' : 'Reading & UoE'}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-[#8C7762]">
                  {section.startQuestion}–{section.endQuestion}
                </span>
              </div>

              <div className={compact ? 'space-y-1' : 'grid grid-cols-1 sm:grid-cols-2 gap-1.5'}>
                {visibleQuestions.map((q) => {
                  const selected = answers[String(q.number)];
                  const isFlagged = flaggedSet.has(q.number);
                  const isActive = activeQuestion === q.number;

                  return (
                    <div
                      key={q.number}
                      className={`flex items-center justify-between gap-1 rounded-lg px-1.5 py-1 transition-colors ${
                        isActive
                          ? 'bg-[#FEF3C7] ring-1 ring-[#D97706]/50'
                          : selected
                            ? 'bg-[#FAF5EC]'
                            : 'hover:bg-[#FAF5EC]/70'
                      }`}
                    >
                      {/* Số câu — bấm để nhảy tới câu */}
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(q.number)}
                        title={`Chuyển đến câu ${q.number}`}
                        className={`font-mono font-bold tabular-nums text-left cursor-pointer hover:text-[#C85A32] transition-colors shrink-0 ${
                          compact ? 'w-6 text-[11px]' : 'w-8 text-xs'
                        } ${selected ? 'text-[#2B2118]' : 'text-[#8C7762]'}`}
                      >
                        {String(q.number).padStart(2, '0')}
                      </button>

                      {/* 4 nút A B C D */}
                      <div className="flex items-center gap-0.5 sm:gap-1">
                        {OPTIONS.map((opt) => {
                          const isChosen = selected === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => onSelectAnswer(q.number, opt)}
                              aria-label={`Câu ${q.number} chọn ${opt}`}
                              className={`rounded-full font-mono font-bold flex items-center justify-center transition-colors cursor-pointer ${
                                compact ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs'
                              } ${
                                isChosen
                                  ? 'bg-[#C85A32] text-white'
                                  : 'bg-[#FFFDF9] text-[#5A4635] border border-[#DFCBB0] hover:border-[#C85A32]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Nút ghim xem lại */}
                      <button
                        type="button"
                        onClick={() => onToggleFlag(q.number)}
                        aria-label={`Đánh dấu xem lại câu ${q.number}`}
                        title={isFlagged ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại'}
                        className={`flex items-center justify-center rounded-md transition-colors cursor-pointer shrink-0 ${
                          compact ? 'w-5 h-5' : 'w-7 h-7'
                        } ${
                          isFlagged
                            ? 'text-[#D97706] bg-[#FEF3C7]'
                            : 'text-[#C5B199] hover:text-[#8C7762]'
                        }`}
                      >
                        <Flag className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} fill={isFlagged ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filter !== 'all' &&
          exam.sections.every((s) =>
            s.groups.every((g) =>
              g.questions.every((q) => {
                const ans = answers[String(q.number)];
                return filter === 'unanswered' ? Boolean(ans) : !flaggedSet.has(q.number);
              }),
            ),
          ) && (
            <p className="text-center text-xs text-[#8C7762] py-6 px-2">
              {filter === 'unanswered'
                ? 'Em đã điền đủ tất cả 80 câu!'
                : 'Chưa có câu nào được đánh dấu xem lại.'}
            </p>
          )}
      </div>
    </div>
  );
}
