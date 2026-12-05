import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Headphones,
  Info,
  MinusCircle,
  Quote,
  XCircle,
} from 'lucide-react';
import type { ExamData, ExamQuestion, OptionKey, SubmissionResult } from '../../types/exam.ts';

const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D'];

type AnswerFilter = 'all' | 'wrong' | 'unanswered' | 'listening' | 'reading';

interface AnswerReviewTabProps {
  exam: ExamData;
  submission: SubmissionResult;
}

export function AnswerReviewTab({ exam, submission }: AnswerReviewTabProps) {
  const [filter, setFilter] = useState<AnswerFilter>('all');
  const [showTranscript, setShowTranscript] = useState(false);

  const questionLookup = useMemo(() => {
    const map = new Map<number, { question: ExamQuestion; groupTitle: string; sectionTitle: string }>();
    for (const sec of exam.sections) {
      for (const grp of sec.groups) {
        for (const q of grp.questions) {
          map.set(q.number, { question: q, groupTitle: grp.title, sectionTitle: sec.title });
        }
      }
    }
    return map;
  }, [exam]);

  const wrongCount = submission.questionResults.filter((r) => !r.isCorrect && r.studentAnswer !== '').length;
  const unansweredCount = submission.questionResults.filter((r) => r.studentAnswer === '').length;

  const filteredResults = useMemo(() => {
    return submission.questionResults.filter((r) => {
      if (filter === 'wrong') return !r.isCorrect;
      if (filter === 'unanswered') return r.studentAnswer === '';
      if (filter === 'listening') return r.sectionId === 'listening';
      if (filter === 'reading') return r.sectionId === 'reading';
      return true;
    });
  }, [submission.questionResults, filter]);

  const hasTranscripts = Boolean(exam.listeningTranscripts && exam.listeningTranscripts.length > 0);

  return (
    <div className="space-y-5">
      {/* Bảng điểm tổng quan */}
      <section className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 sm:p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#FEF9EE] border border-[#E6C57B] p-3">
            <p className="text-xs font-semibold text-[#8C5B15]">Tổng điểm</p>
            <p className="font-mono text-2xl font-bold tabular-nums text-[#2B2118] mt-0.5">
              {submission.totalScore}/{submission.totalQuestions}
            </p>
            <p className="text-xs text-[#6B5847] mt-0.5">
              {Math.round((submission.totalScore / submission.totalQuestions) * 100)}% chính xác
            </p>
          </div>

          {submission.sectionScores.map((sec) => (
            <div key={sec.sectionId} className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] p-3">
              <p className="text-xs font-semibold text-[#6B5847] truncate">{sec.title}</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-[#2B2118] mt-0.5">
                {sec.correct}/{sec.total}
              </p>
              <p className="text-xs text-[#6B5847] mt-0.5">
                Trống {sec.unanswered} câu
              </p>
            </div>
          ))}

          <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] p-3">
            <p className="text-xs font-semibold text-[#6B5847]">Thời gian làm</p>
            <p className="font-mono text-2xl font-bold tabular-nums text-[#2B2118] mt-0.5">
              {submission.elapsedMinutes} phút
            </p>
            <p className="text-xs text-[#6B5847] mt-0.5">
              Sai {wrongCount} · Trống {unansweredCount}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#FDF8F0] border border-[#E6D5BE] px-3.5 py-2.5 text-xs sm:text-sm text-[#5A4635]">
          <Info className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {exam.answerKeyNote}{' '}
            {!exam.hasOfficialTranscript &&
              'Phần Listening chưa có bản transcript rời từ giáo viên, nhưng mỗi câu đều kèm câu trích nghe trực tiếp từ file MP3 gốc để em đối chiếu.'}
          </p>
        </div>

        {hasTranscripts && exam.listeningTranscripts && (
          <div className="mt-3 rounded-xl border border-[#E6C57B] bg-[#FEF9EE] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-2 text-left text-sm font-bold text-[#7A4B0E] hover:bg-[#FCEFC9]/60 transition-colors cursor-pointer"
              aria-expanded={showTranscript}
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>Xem Transcript chính thức phần Listening (Part 1 &amp; Part 2)</span>
              </span>
              {showTranscript ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>

            {showTranscript && (
              <div className="border-t border-[#E6C57B]/70 bg-[#FFFDF9] p-4 sm:p-5 space-y-6">
                {exam.listeningTranscripts.map((part) => (
                  <div key={part.id} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#EFE3D0]">
                      <h4 className="font-bold text-sm sm:text-base text-[#2B2118]">{part.title}</h4>
                      <span className="font-mono text-xs font-semibold text-[#C85A32]">
                        {part.questionRange}
                      </span>
                    </div>
                    <div className="space-y-2.5 text-sm leading-relaxed text-[#3B2E22]">
                      {part.lines.map((line, idx) => (
                        <p key={idx}>
                          <strong className="font-bold text-[#2B2118]">{line.speaker}:</strong>{' '}
                          {line.text}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Bộ lọc nhanh */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: `Tất cả (${submission.totalQuestions})` },
            { id: 'wrong', label: `Cần xem lại (${wrongCount + unansweredCount})` },
            { id: 'unanswered', label: `Bỏ trống (${unansweredCount})` },
            { id: 'listening', label: `Listening (1–${exam.listeningCount})` },
            { id: 'reading', label: `Reading & UoE (${exam.listeningCount + 1}–${exam.totalQuestions})` },
          ] as Array<{ id: AnswerFilter; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filter === item.id
                ? 'bg-[#2B2118] text-white'
                : 'bg-[#FFFDF9] text-[#5A4635] border border-[#E6D5BE] hover:bg-[#FAF3E8]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Danh sách chi tiết từng câu */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-8 text-center text-sm text-[#6B5847]">
            Không có câu nào trong mục lọc này. Rất tốt!
          </div>
        ) : (
          filteredResults.map((res) => {
            const meta = questionLookup.get(res.number);
            const exp = exam.explanations[res.number];
            if (!meta || !exp) return null;

            const isUnanswered = res.studentAnswer === '';
            const wrongKeys = OPTIONS.filter((k) => k !== res.correctAnswer && exp.wrongOptionsVi[k]);

            return (
              <article
                key={res.number}
                className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F0E3D1]">
                  <div className="flex items-center gap-2 min-w-0">
                    {res.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#2E7D52] shrink-0" />
                    ) : isUnanswered ? (
                      <MinusCircle className="w-5 h-5 text-[#D97706] shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#C85A32] shrink-0" />
                    )}
                    <span className="font-mono text-sm font-bold text-[#2B2118]">
                      Câu {res.number}
                    </span>
                    <span className="text-xs text-[#8C7762] truncate">· {meta.groupTitle}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs sm:text-sm font-mono tabular-nums">
                    <span className="text-[#5A4635]">
                      Em chọn:{' '}
                      <strong
                        className={
                          res.isCorrect
                            ? 'text-[#2E7D52]'
                            : isUnanswered
                              ? 'text-[#B45309]'
                              : 'text-[#C85A32]'
                        }
                      >
                        {isUnanswered ? 'Trống' : res.studentAnswer}
                      </strong>
                    </span>
                    <span className="text-[#5A4635]">
                      Đáp án đúng:{' '}
                      <strong className="text-[#2E7D52]">{res.correctAnswer}</strong>
                    </span>
                  </div>
                </div>

                {/* Đề câu hỏi & các lựa chọn */}
                <p className="text-sm sm:text-[15px] font-medium text-[#2B2118] whitespace-pre-line leading-relaxed">
                  {meta.question.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {OPTIONS.map((opt) => {
                    const isRight = opt === res.correctAnswer;
                    const isStudentWrong = opt === res.studentAnswer && !isRight;
                    return (
                      <div
                        key={opt}
                        className={`rounded-xl border px-3 py-2 flex items-start gap-2 ${
                          isRight
                            ? 'border-[#2E7D52]/50 bg-[#E9F6EE] text-[#1B4D32]'
                            : isStudentWrong
                              ? 'border-[#C85A32]/50 bg-[#FFF4F2] text-[#8C2D19]'
                              : 'border-[#EFE3D0] bg-[#FDFBF7] text-[#5A4635]'
                        }`}
                      >
                        <span className="font-mono font-bold shrink-0">{opt}.</span>
                        <span className="leading-snug">{meta.question.options[opt]}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Giải thích chi tiết tiếng Việt */}
                <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] p-3.5 space-y-2.5 text-sm">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#2E7D52] mb-0.5">
                      Vì sao {res.correctAnswer} đúng
                    </p>
                    <p className="text-[#2B2118] leading-relaxed">{exp.explanationVi}</p>
                  </div>

                  {wrongKeys.length > 0 && (
                    <div className="pt-2 border-t border-[#E6D5BE]/80">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#9A4022] mb-1">
                        Vì sao các phương án khác sai
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#4B3A2C]">
                        {wrongKeys.map((k) => (
                          <li key={k} className="leading-relaxed">
                            <strong className="font-mono text-[#2B2118]">{k}:</strong>{' '}
                            {exp.wrongOptionsVi[k]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.evidenceQuote && (
                    <div className="pt-2 border-t border-[#E6D5BE]/80 flex items-start gap-2 text-xs sm:text-sm text-[#5A4635]">
                      {exp.isAudioEvidence ? (
                        <Headphones className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                      ) : (
                        <Quote className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                      )}
                      <p className="italic leading-relaxed">
                        <span className="not-italic font-semibold text-[#2B2118]">
                          {exp.isAudioEvidence ? 'Dẫn chứng file nghe: ' : 'Câu dẫn chứng: '}
                        </span>
                        {exp.evidenceQuote}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
