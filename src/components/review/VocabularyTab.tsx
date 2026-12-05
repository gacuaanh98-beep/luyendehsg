import { useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { ExamData, OptionKey, PracticeProgressScore } from '../../types/exam.ts';

const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D'];

interface VocabularyTabProps {
  exam: ExamData;
  onScoreChange: (score: PracticeProgressScore) => void;
}

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function VocabularyTab({ exam, onScoreChange }: VocabularyTabProps) {
  const { vocabulary, vocabExercises } = exam;

  // Xáo trộn cố định danh sách nghĩa cho bài nối nghĩa (deterministic để không nhảy khi render)
  const shuffledMeanings = useMemo(() => {
    const items = [...vocabExercises.matching];
    // Đảo vị trí rõ ràng để học sinh phải suy nghĩ khi nối
    return [items[3], items[0], items[5], items[1], items[4], items[2]].filter(Boolean);
  }, [vocabExercises.matching]);

  // Trạng thái bài tập 1: Nối nghĩa (termId -> chosen meaningId)
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  // Trạng thái bài tập 2: Điền từ (fillId -> text)
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  // Trạng thái bài tập 3: Trắc nghiệm (mcqId -> OptionKey)
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, OptionKey>>({});

  const [isGraded, setIsGraded] = useState(false);

  const totalItems =
    vocabExercises.matching.length +
    vocabExercises.fillInBlank.length +
    vocabExercises.multipleChoice.length;

  const computeScore = () => {
    let correct = 0;

    for (const m of vocabExercises.matching) {
      if (matchAnswers[m.id] === m.id) correct++;
    }
    for (const f of vocabExercises.fillInBlank) {
      const userVal = normalizeAnswer(fillAnswers[f.id] ?? '');
      const validList = (f.acceptedAnswers ?? [f.answer]).map(normalizeAnswer);
      if (userVal && validList.includes(userVal)) correct++;
    }
    for (const mc of vocabExercises.multipleChoice) {
      if (mcqAnswers[mc.id] === mc.correctAnswer) correct++;
    }

    return { correct, total: totalItems };
  };

  const currentScore = computeScore();

  const handleGrade = () => {
    setIsGraded(true);
    onScoreChange(computeScore());
  };

  const handleReset = () => {
    setMatchAnswers({});
    setFillAnswers({});
    setMcqAnswers({});
    setIsGraded(false);
  };

  return (
    <div className="space-y-7">
      {/* PHẦN A: Kho từ vựng / cụm từ khó trong đề */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-xl text-[#2B2118] flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[#C85A32]" />
              <span>Từ vựng &amp; cụm từ đắt giá trong đề ({vocabulary.length} mục)</span>
            </h2>
            <p className="text-sm text-[#6B5847] mt-0.5">
              Học kỹ phiên âm, nghĩa, collocation và câu ví dụ rồi làm 3 bài tập chấm điểm ngay bên dưới.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {vocabulary.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 space-y-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="font-bold text-base sm:text-[17px] text-[#2B2118]">{item.term}</h3>
                  <span className="font-mono text-xs text-[#8C5B15]">{item.ipa}</span>
                  <span className="text-xs italic text-[#6B5847]">({item.partOfSpeech})</span>
                </div>
                <span className="text-xs font-semibold text-[#8C7762] shrink-0">{item.questionRef}</span>
              </div>

              <p className="text-sm font-semibold text-[#C85A32]">{item.meaningVi}</p>

              <p className="text-xs text-[#5A4635]">
                <strong className="text-[#2B2118]">Collocations:</strong> {item.collocations.join(' · ')}
              </p>

              <div className="rounded-xl bg-[#FAF3E8] px-3 py-2 text-xs sm:text-sm space-y-0.5">
                <p className="text-[#2B2118] leading-snug">{item.exampleEn}</p>
                <p className="text-[#6B5847] italic leading-snug">{item.exampleVi}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PHẦN B: 3 Bài tập thực hành có chấm điểm */}
      <section className="rounded-3xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFE3D0]">
          <div>
            <h2 className="font-display font-bold text-xl text-[#2B2118] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C85A32]" />
              <span>Bài tập vận dụng từ vựng ({totalItems} câu)</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5847] mt-0.5">
              Hoàn thành 3 phần Nối nghĩa, Điền từ và Trắc nghiệm rồi bấm &ldquo;Chấm điểm&rdquo; để lưu vào Tổng kết.
            </p>
          </div>

          {isGraded && (
            <div className="rounded-xl bg-[#E9F6EE] border border-[#2E7D52]/40 px-4 py-2 text-sm font-bold text-[#1B4D32] font-mono tabular-nums">
              Điểm từ vựng: {currentScore.correct}/{currentScore.total}
            </div>
          )}
        </div>

        {/* Bài tập 1: Nối nghĩa */}
        <div className="space-y-3">
          <h3 className="font-bold text-base text-[#2B2118]">
            Bài 1: Nối từ/cụm từ với nghĩa tiếng Việt đúng ({vocabExercises.matching.length} câu)
          </h3>
          <div className="space-y-2.5">
            {vocabExercises.matching.map((m, idx) => {
              const chosenId = matchAnswers[m.id] ?? '';
              const isCorrect = isGraded && chosenId === m.id;
              const isWrong = isGraded && chosenId !== m.id;

              return (
                <div
                  key={m.id}
                  className={`rounded-xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                    isCorrect
                      ? 'border-[#2E7D52]/50 bg-[#E9F6EE]'
                      : isWrong
                        ? 'border-[#C85A32]/50 bg-[#FFF4F2]'
                        : 'border-[#E6D5BE] bg-[#FDFBF7]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#8C7762]">{idx + 1}.</span>
                    <span className="font-bold text-sm sm:text-base text-[#2B2118]">{m.term}</span>
                  </div>

                  <div className="sm:w-[60%] space-y-1">
                    <select
                      aria-label={`Chọn nghĩa cho ${m.term}`}
                      value={chosenId}
                      onChange={(e) => {
                        setMatchAnswers((prev) => ({ ...prev, [m.id]: e.target.value }));
                        if (isGraded) setIsGraded(false);
                      }}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[#DEC9AC] bg-[#FFFDF9] text-sm text-[#2B2118]"
                    >
                      <option value="">-- Chọn nghĩa tiếng Việt --</option>
                      {shuffledMeanings.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.meaningVi}
                        </option>
                      ))}
                    </select>
                    {isWrong && (
                      <p className="text-xs text-[#991B1B] font-medium">
                        Đáp án đúng: <strong className="text-[#1B4D32]">{m.meaningVi}</strong>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bài tập 2: Điền từ */}
        <div className="space-y-3 pt-4 border-t border-[#EFE3D0]">
          <h3 className="font-bold text-base text-[#2B2118]">
            Bài 2: Điền 1 từ thích hợp vào chỗ trống ({vocabExercises.fillInBlank.length} câu)
          </h3>
          <div className="space-y-3">
            {vocabExercises.fillInBlank.map((f, idx) => {
              const val = fillAnswers[f.id] ?? '';
              const validList = (f.acceptedAnswers ?? [f.answer]).map(normalizeAnswer);
              const isCorrect = isGraded && validList.includes(normalizeAnswer(val));
              const isWrong = isGraded && !isCorrect;

              return (
                <div
                  key={f.id}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isCorrect
                      ? 'border-[#2E7D52]/50 bg-[#E9F6EE]'
                      : isWrong
                        ? 'border-[#C85A32]/50 bg-[#FFF4F2]'
                        : 'border-[#E6D5BE] bg-[#FDFBF7]'
                  }`}
                >
                  <p className="text-sm sm:text-[15px] text-[#2B2118] leading-relaxed">
                    <span className="font-mono text-xs font-bold text-[#8C7762] mr-1.5">{idx + 1}.</span>
                    {f.sentenceWithBlank}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        setFillAnswers((prev) => ({ ...prev, [f.id]: e.target.value }));
                        if (isGraded) setIsGraded(false);
                      }}
                      placeholder={`Gợi ý: ${f.hintVi}`}
                      className="sm:w-72 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DEC9AC] bg-[#FFFDF9] text-sm text-[#2B2118] placeholder:text-[#9C8772]"
                    />
                    {isGraded && (
                      <span
                        className={`text-xs sm:text-sm font-semibold inline-flex items-center gap-1 ${
                          isCorrect ? 'text-[#2E7D52]' : 'text-[#991B1B]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Chính xác!
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> Đáp án: <strong className="font-mono">{f.answer}</strong>
                          </>
                        )}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bài tập 3: Trắc nghiệm từ vựng */}
        <div className="space-y-3 pt-4 border-t border-[#EFE3D0]">
          <h3 className="font-bold text-base text-[#2B2118]">
            Bài 3: Trắc nghiệm từ vựng theo ngữ cảnh ({vocabExercises.multipleChoice.length} câu)
          </h3>
          <div className="space-y-3">
            {vocabExercises.multipleChoice.map((mc, idx) => {
              const chosen = mcqAnswers[mc.id];
              return (
                <div key={mc.id} className="rounded-xl border border-[#E6D5BE] bg-[#FDFBF7] p-3.5 space-y-2.5">
                  <p className="text-sm sm:text-[15px] font-medium text-[#2B2118] leading-relaxed">
                    <span className="font-mono text-xs font-bold text-[#8C7762] mr-1.5">{idx + 1}.</span>
                    {mc.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {OPTIONS.map((opt) => {
                      const isChosen = chosen === opt;
                      const isRight = isGraded && opt === mc.correctAnswer;
                      const isWrongChosen = isGraded && isChosen && opt !== mc.correctAnswer;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setMcqAnswers((prev) => ({ ...prev, [mc.id]: opt }));
                            if (isGraded) setIsGraded(false);
                          }}
                          className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                            isRight
                              ? 'border-[#2E7D52] bg-[#E9F6EE] text-[#1B4D32] font-semibold'
                              : isWrongChosen
                                ? 'border-[#C85A32] bg-[#FFF4F2] text-[#991B1B]'
                                : isChosen
                                  ? 'border-[#C85A32] bg-[#FEF4E8] text-[#2B2118] font-semibold'
                                  : 'border-[#E6D5BE] bg-[#FFFDF9] hover:bg-[#FAF3E8] text-[#2B2118]'
                          }`}
                        >
                          <span className="font-mono text-xs font-bold">{opt}.</span>
                          <span>{mc.options[opt]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isGraded && (
                    <p className="text-xs sm:text-sm text-[#5A4635] bg-[#FAF3E8] rounded-lg px-3 py-2">
                      <strong className="text-[#2E7D52]">Giải thích ({mc.correctAnswer}):</strong> {mc.explanationVi}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Nút Chấm điểm / Làm lại */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE3D0]">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DEC9AC] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-sm font-semibold text-[#2B2118] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại</span>
          </button>

          <button
            type="button"
            onClick={handleGrade}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-bold text-sm cursor-pointer transition-colors"
          >
            Chấm điểm từ vựng
          </button>
        </div>
      </section>
    </div>
  );
}
