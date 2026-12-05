import { Fragment, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, GitBranch, RotateCcw } from 'lucide-react';
import type { ExamData, PracticeProgressScore } from '../../types/exam.ts';

interface ReadingFlowTabProps {
  exam: ExamData;
  onScoreChange: (score: PracticeProgressScore) => void;
}

interface ClozeSegment {
  type: 'text' | 'blank';
  value: string;
  blankKey?: string;
}

function parseClozeTemplate(paragraphId: string, template: string): ClozeSegment[] {
  const parts = template.split(/(\[\[[^\]]+\]\])/g);
  let blankIndex = 0;
  return parts.map((part) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      const keyword = part.slice(2, -2);
      const blankKey = `${paragraphId}__${blankIndex++}`;
      return { type: 'blank', value: keyword, blankKey };
    }
    return { type: 'text', value: part };
  });
}

function normalizeWord(val: string): string {
  return val.trim().toLowerCase().replace(/[^a-z0-9'-]/g, '');
}

export function ReadingFlowTab({ exam, onScoreChange }: ReadingFlowTabProps) {
  const [selectedFlowId, setSelectedFlowId] = useState(exam.readingFlows[0]?.id ?? '');
  const [isClozeMode, setIsClozeMode] = useState(false);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [isGraded, setIsGraded] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  const selectedFlow =
    exam.readingFlows.find((f) => f.id === selectedFlowId) ?? exam.readingFlows[0];

  // Danh sách toàn bộ ô trống của TẤT CẢ các bài đọc để tính điểm tổng mạch bài đọc
  const allBlanks = useMemo(() => {
    const list: Array<{ flowId: string; blankKey: string; expected: string }> = [];
    for (const flow of exam.readingFlows) {
      for (const p of flow.paragraphs) {
        const segs = parseClozeTemplate(p.id, p.clozeEnglish);
        for (const s of segs) {
          if (s.type === 'blank' && s.blankKey) {
            list.push({ flowId: flow.id, blankKey: s.blankKey, expected: s.value });
          }
        }
      }
    }
    return list;
  }, [exam.readingFlows]);

  const computeScores = () => {
    let totalCorrect = 0;
    let currentCorrect = 0;
    let currentTotal = 0;

    for (const b of allBlanks) {
      const ok = normalizeWord(inputs[b.blankKey] ?? '') === normalizeWord(b.expected);
      if (ok) totalCorrect++;
      if (b.flowId === selectedFlow?.id) {
        currentTotal++;
        if (ok) currentCorrect++;
      }
    }

    return {
      totalCorrect,
      totalBlanks: allBlanks.length,
      currentCorrect,
      currentTotal,
    };
  };

  const scores = computeScores();

  const handleGrade = () => {
    setIsGraded(true);
    const s = computeScores();
    onScoreChange({ correct: s.totalCorrect, total: s.totalBlanks });
  };

  const handleResetCurrent = () => {
    if (!selectedFlow) return;
    setInputs((prev) => {
      const next = { ...prev };
      for (const b of allBlanks) {
        if (b.flowId === selectedFlow.id) {
          delete next[b.blankKey];
        }
      }
      return next;
    });
    setIsGraded(false);
    setShowAnswers(false);
  };

  if (!selectedFlow) return null;

  return (
    <div className="space-y-5">
      {/* Tiêu đề & nút bật/tắt chế độ ẩn từ khóa */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-xl text-[#2B2118] flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-[#C85A32]" />
            <span>Mạch thông tin từng bài đọc</span>
          </h2>
          <p className="text-sm text-[#6B5847] mt-0.5">
            Tiếng Anh bên trái · Giải thích tiếng Việt bên phải. Bật chế độ ẩn từ khóa để tự kiểm tra trí nhớ.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsClozeMode((v) => !v);
            setIsGraded(false);
            setShowAnswers(false);
          }}
          className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            isClozeMode
              ? 'bg-[#C85A32] text-white'
              : 'bg-[#FEF9EE] border border-[#E6C57B] text-[#92400E] hover:bg-[#FDE68A]/50'
          }`}
        >
          {isClozeMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{isClozeMode ? 'Đang bật: Ẩn từ khóa' : 'Bật chế độ ẩn từ khóa'}</span>
        </button>
      </div>

      {/* Chọn từng bài đọc trong đề */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 warm-scroll">
        {exam.readingFlows.map((flow) => {
          const active = flow.id === selectedFlow.id;
          return (
            <button
              key={flow.id}
              type="button"
              onClick={() => setSelectedFlowId(flow.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#2B2118] text-white'
                  : 'bg-[#FFFDF9] text-[#5A4635] border border-[#E6D5BE] hover:bg-[#FAF3E8]'
              }`}
            >
              {flow.title} ({flow.questionRange})
            </button>
          );
        })}
      </div>

      {/* Sơ đồ theo từng đoạn: Tiếng Anh bên trái — Giải thích Tiếng Việt bên phải */}
      <div className="space-y-3.5">
        {selectedFlow.paragraphs.map((para, idx) => {
          const segments = parseClozeTemplate(para.id, para.clozeEnglish);
          return (
            <div key={para.id} className="relative">
              <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#FAF3E8] border-b border-[#E6D5BE] flex items-center justify-between gap-2">
                  <p className="font-bold text-sm text-[#2B2118]">{para.label}</p>
                  <span className="font-mono text-xs text-[#8C7762]">
                    Đoạn {idx + 1}/{selectedFlow.paragraphs.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFE3D0]">
                  {/* Cột trái: Tiếng Anh (hoặc chế độ ẩn từ khóa) */}
                  <div className="p-4 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#8C5B15]">
                      {isClozeMode ? 'Điền từ khóa tiếng Anh' : 'English Flow'}
                    </p>

                    {!isClozeMode ? (
                      <p className="text-sm sm:text-[15px] text-[#2B2118] leading-relaxed font-medium">
                        {para.englishFlow}
                      </p>
                    ) : (
                      <div className="text-sm sm:text-[15px] text-[#2B2118] leading-loose">
                        {segments.map((seg, sIdx) => {
                          if (seg.type === 'text') {
                            return <Fragment key={sIdx}>{seg.value}</Fragment>;
                          }
                          const key = seg.blankKey!;
                          const userVal = inputs[key] ?? '';
                          const isOk = isGraded && normalizeWord(userVal) === normalizeWord(seg.value);
                          const isWrong = isGraded && !isOk;

                          return (
                            <span key={key} className="inline-flex items-center gap-1 mx-1 align-baseline">
                              <input
                                type="text"
                                value={userVal}
                                onChange={(e) => {
                                  setInputs((prev) => ({ ...prev, [key]: e.target.value }));
                                  if (isGraded) setIsGraded(false);
                                }}
                                aria-label={`Điền từ khóa đoạn ${idx + 1}`}
                                placeholder={`${seg.value[0]}... (${seg.value.length})`}
                                className={`w-28 sm:w-32 px-2 py-0.5 rounded-lg border text-sm font-mono font-semibold transition-colors ${
                                  isOk
                                    ? 'border-[#2E7D52] bg-[#E9F6EE] text-[#1B4D32]'
                                    : isWrong
                                      ? 'border-[#C85A32] bg-[#FFF4F2] text-[#991B1B]'
                                      : 'border-[#D4B483] bg-[#FEF9EE] text-[#2B2118]'
                                }`}
                              />
                              {(showAnswers || isWrong) && (
                                <span className="text-xs font-mono font-bold text-[#2E7D52]">
                                  ({seg.value})
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Cột phải: Giải thích tiếng Việt */}
                  <div className="p-4 space-y-2 bg-[#FDFBF7]">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#C85A32]">
                      Giải thích tiếng Việt
                    </p>
                    <p className="text-sm text-[#4B3A2C] leading-relaxed">
                      {para.vietnameseExplain}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Thanh chấm điểm khi bật chế độ ẩn từ khóa */}
      {isClozeMode && (
        <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#2B2118]">
            {isGraded ? (
              <span className="inline-flex items-center gap-2 font-bold text-[#1B4D32]">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D52]" />
                Bài này: <span className="font-mono tabular-nums">{scores.currentCorrect}/{scores.currentTotal}</span> · Tổng tất cả bài đọc:{' '}
                <span className="font-mono tabular-nums">{scores.totalCorrect}/{scores.totalBlanks}</span>
              </span>
            ) : (
              <span className="text-[#6B5847]">
                Điền các từ khóa còn thiếu (gợi ý chữ cái đầu và số ký tự) rồi bấm &ldquo;Chấm điểm&rdquo;.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAnswers((v) => !v)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-xs sm:text-sm font-semibold text-[#2B2118] cursor-pointer"
            >
              {showAnswers ? 'Ẩn đáp án' : 'Xem đáp án'}
            </button>
            <button
              type="button"
              onClick={handleResetCurrent}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-xs sm:text-sm font-semibold text-[#2B2118] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại</span>
            </button>
            <button
              type="button"
              onClick={handleGrade}
              className="min-h-[40px] px-5 py-2 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Chấm điểm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
