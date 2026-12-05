import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  GripVertical,
  Headphones,
  ListChecks,
  Minus,
  Plus,
  Send,
  X,
} from 'lucide-react';
import type { ExamData, ExamDraft, OptionKey, QuestionGroup } from '../types/exam.ts';
import { loadExamFontSize, saveExamFontSize } from '../lib/storage.ts';
import { AnswerSheet } from './AnswerSheet.tsx';
import { FormattedPassage } from './FormattedPassage.tsx';
import { MotherHenLogo } from './MotherHenLogo.tsx';
import { PersistentAudioPlayer } from './PersistentAudioPlayer.tsx';

const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D'];

interface ExamRoomProps {
  exam: ExamData;
  draft: ExamDraft;
  onUpdateDraft: (updater: (prev: ExamDraft) => ExamDraft) => void;
  onSubmitExam: (reason: 'manual' | 'timeout') => void;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const QUESTION_FONT_CLASS: Record<number, string> = {
  14: 'text-[14px]',
  15: 'text-[15px]',
  16: 'text-[16px]',
  17: 'text-[17px]',
  18: 'text-[18px]',
  19: 'text-[19px]',
  20: 'text-[20px]',
  21: 'text-[21px]',
  22: 'text-[22px]',
};

export function ExamRoom({ exam, draft, onUpdateDraft, onSubmitExam }: ExamRoomProps) {
  const [remainingSec, setRemainingSec] = useState<number>(() =>
    Math.max(0, Math.ceil((draft.endAt - Date.now()) / 1000)),
  );
  const [timeBanner, setTimeBanner] = useState<string | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMobileSheet, setShowMobileSheet] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const [fontSizePx, setFontSizePx] = useState<number>(() => loadExamFontSize());

  // Thanh kéo chỉnh độ rộng 2 cột Bài đọc | Câu hỏi trên desktop (>= 1024px)
  const [passageWidthPct, setPassageWidthPct] = useState<number>(50);
  const [isResizing, setIsResizing] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  // Điều chỉnh nhanh tỉ lệ nửa trên/nửa dưới cho bài đọc trên điện thoại
  const [mobilePassageHeightPct, setMobilePassageHeightPct] = useState<number>(46);

  const warned10Ref = useRef(false);
  const warned5Ref = useRef(false);
  const autoSubmittedRef = useRef(false);
  const pendingScrollQuestionRef = useRef<number | null>(null);

  // Danh sách phẳng tất cả các nhóm câu hỏi để chuyển Trước / Sau mượt mà
  const allGroups = useMemo(() => {
    const list: Array<{ sectionId: 'listening' | 'reading'; group: QuestionGroup }> = [];
    for (const sec of exam.sections) {
      for (const grp of sec.groups) {
        list.push({ sectionId: sec.id, group: grp });
      }
    }
    return list;
  }, [exam]);

  const currentSection =
    exam.sections.find((s) => s.id === draft.activeSectionId) ?? exam.sections[0];

  const currentGroup =
    currentSection.groups.find((g) => g.id === draft.activeGroupId) ??
    currentSection.groups[0];

  const currentFlatIndex = allGroups.findIndex(
    (item) => item.sectionId === currentSection.id && item.group.id === currentGroup.id,
  );

  // Bộ đếm ngược dựa trên mốc tuyệt đối draft.endAt — tải lại trang không bao giờ đặt lại giờ
  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.ceil((draft.endAt - Date.now()) / 1000));
      setRemainingSec(left);

      if (left <= 600 && left > 300 && !warned10Ref.current) {
        warned10Ref.current = true;
        setTimeBanner('Còn 10 phút làm bài! Em hãy rà soát lại các câu còn bỏ trống nhé.');
      }
      if (left <= 300 && left > 0 && !warned5Ref.current) {
        warned5Ref.current = true;
        setTimeBanner('Chỉ còn 5 phút cuối! Hệ thống sẽ tự động nộp bài khi hết giờ.');
      }
      if (left === 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        onSubmitExam('timeout');
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [draft.endAt, onSubmitExam]);

  // Xử lý kéo thanh chia độ rộng bài đọc & câu hỏi trên màn hình rộng (>= 1024px)
  useEffect(() => {
    if (!isResizing) return;

    const handlePointerMove = (e: PointerEvent) => {
      const container = splitContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setPassageWidthPct(Math.max(32, Math.min(68, pct)));
    };

    const handlePointerUp = () => {
      setIsResizing(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isResizing]);

  // Cuộn tới câu hỏi được chọn sau khi chuyển section/group
  useEffect(() => {
    const targetQ = pendingScrollQuestionRef.current;
    if (targetQ === null) return;
    pendingScrollQuestionRef.current = null;

    window.requestAnimationFrame(() => {
      const el = document.getElementById(`question-card-${targetQ}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }, [currentSection.id, currentGroup.id]);

  const adjustFontSize = (delta: number) => {
    setFontSizePx((prev) => {
      const next = Math.max(14, Math.min(22, prev + delta));
      saveExamFontSize(next);
      return next;
    });
  };

  const handleSelectSection = (sectionId: 'listening' | 'reading') => {
    const targetSec = exam.sections.find((s) => s.id === sectionId);
    if (!targetSec) return;
    onUpdateDraft((prev) => ({
      ...prev,
      activeSectionId: sectionId,
      activeGroupId: targetSec.groups[0]?.id ?? prev.activeGroupId,
      updatedAt: Date.now(),
    }));
  };

  const handleSelectGroup = (sectionId: 'listening' | 'reading', groupId: string) => {
    onUpdateDraft((prev) => ({
      ...prev,
      activeSectionId: sectionId,
      activeGroupId: groupId,
      updatedAt: Date.now(),
    }));
  };

  const handleSelectAnswer = useCallback(
    (questionNumber: number, option: OptionKey) => {
      setActiveQuestion(questionNumber);
      onUpdateDraft((prev) => ({
        ...prev,
        answers: {
          ...prev.answers,
          [String(questionNumber)]: option,
        },
        updatedAt: Date.now(),
      }));
    },
    [onUpdateDraft],
  );

  const handleToggleFlag = useCallback(
    (questionNumber: number) => {
      onUpdateDraft((prev) => {
        const exists = prev.flagged.includes(questionNumber);
        return {
          ...prev,
          flagged: exists
            ? prev.flagged.filter((n) => n !== questionNumber)
            : [...prev.flagged, questionNumber],
          updatedAt: Date.now(),
        };
      });
    },
    [onUpdateDraft],
  );

  const handleAudioTimePersist = useCallback(
    (seconds: number) => {
      onUpdateDraft((prev) => ({
        ...prev,
        audioTime: seconds,
        updatedAt: Date.now(),
      }));
    },
    [onUpdateDraft],
  );

  const handleJumpToQuestion = useCallback(
    (questionNumber: number) => {
      setActiveQuestion(questionNumber);
      setShowMobileSheet(false);

      for (const sec of exam.sections) {
        for (const grp of sec.groups) {
          if (grp.questions.some((q) => q.number === questionNumber)) {
            const needSwitch =
              sec.id !== draft.activeSectionId || grp.id !== draft.activeGroupId;
            if (needSwitch) {
              pendingScrollQuestionRef.current = questionNumber;
              onUpdateDraft((prev) => ({
                ...prev,
                activeSectionId: sec.id,
                activeGroupId: grp.id,
                updatedAt: Date.now(),
              }));
            } else {
              const el = document.getElementById(`question-card-${questionNumber}`);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
          }
        }
      }
    },
    [exam, draft.activeSectionId, draft.activeGroupId, onUpdateDraft],
  );

  const flaggedSet = useMemo(() => new Set(draft.flagged), [draft.flagged]);
  const answeredCount = Object.keys(draft.answers).length;
  const totalUnanswered = exam.totalQuestions - answeredCount;

  // Thống kê câu bỏ trống theo từng phần cho hộp thoại xác nhận nộp bài
  const sectionUnansweredStats = useMemo(() => {
    return exam.sections.map((sec) => {
      let answered = 0;
      let total = 0;
      for (const g of sec.groups) {
        for (const q of g.questions) {
          total++;
          if (draft.answers[String(q.number)]) answered++;
        }
      }
      return {
        id: sec.id,
        title: sec.title,
        answered,
        unanswered: total - answered,
        total,
      };
    });
  }, [exam, draft.answers]);

  const isUrgent5 = remainingSec <= 300;
  const isWarning10 = remainingSec <= 600 && remainingSec > 300;
  const hasPassage = Boolean(currentGroup.passage);
  const qFontClass = QUESTION_FONT_CLASS[fontSizePx] ?? 'text-[16px]';

  const renderQuestionsList = () => (
    <div className="space-y-3.5 pb-6">
      <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] px-3.5 py-2.5">
        <p className="font-bold text-sm text-[#2B2118]">{currentGroup.title}</p>
        <p className="text-xs sm:text-sm text-[#5A4635] mt-0.5 leading-relaxed">
          {currentGroup.instruction}
        </p>
      </div>

      {currentGroup.questions.map((q) => {
        const selected = draft.answers[String(q.number)];
        const isFlagged = flaggedSet.has(q.number);
        const isHighlighted = activeQuestion === q.number;

        return (
          <article
            key={q.number}
            id={`question-card-${q.number}`}
            className={`rounded-2xl border p-3.5 sm:p-4 bg-[#FFFDF9] transition-colors ${
              isHighlighted
                ? 'border-[#C85A32] ring-1 ring-[#C85A32]/25'
                : 'border-[#E6D5BE]'
            }`}
          >
            <div className="flex items-start justify-between gap-2.5 mb-2.5">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded-md bg-[#F5EBDC] text-[#2B2118] shrink-0 mt-0.5">
                  Câu {q.number}
                </span>
                <p
                  className={`font-medium text-[#2B2118] leading-relaxed whitespace-pre-line ${qFontClass}`}
                >
                  {q.prompt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggleFlag(q.number)}
                aria-label={`Đánh dấu xem lại câu ${q.number}`}
                title={isFlagged ? 'Bỏ đánh dấu xem lại' : 'Đánh dấu xem lại'}
                className={`min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isFlagged
                    ? 'bg-[#FEF3C7] text-[#B45309] border border-[#E6C57B]'
                    : 'text-[#B29B82] hover:bg-[#FAF3E8] hover:text-[#6B5847]'
                }`}
              >
                <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {OPTIONS.map((opt) => {
                const isChosen = selected === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectAnswer(q.number, opt)}
                    className={`w-full min-h-[44px] text-left rounded-xl border px-3 py-2.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                      isChosen
                        ? 'border-[#C85A32] bg-[#FEF4E8] text-[#2B2118]'
                        : 'border-[#EAE0D0] bg-[#FDFBF7] hover:bg-[#FAF3E8] text-[#2B2118]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        isChosen
                          ? 'bg-[#C85A32] text-white'
                          : 'bg-[#EFE3D0] text-[#5A4635]'
                      }`}
                    >
                      {opt}
                    </span>
                    <span className={`leading-snug ${qFontClass}`}>{q.options[opt]}</span>
                  </button>
                );
              })}
            </div>
          </article>
        );
      })}

      {/* Nút chuyển bài trước / bài tiếp theo */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <button
          type="button"
          disabled={currentFlatIndex <= 0}
          onClick={() => {
            const prev = allGroups[currentFlatIndex - 1];
            if (prev) handleSelectGroup(prev.sectionId, prev.group.id);
          }}
          className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#E6D5BE] bg-[#FFFDF9] hover:bg-[#FAF3E8] disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-[#2B2118] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Phần trước</span>
        </button>

        {currentFlatIndex < allGroups.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              const next = allGroups[currentFlatIndex + 1];
              if (next) handleSelectGroup(next.sectionId, next.group.id);
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2B2118] hover:bg-[#433325] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Phần tiếp theo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Nộp bài</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="h-[100dvh] flex flex-col bg-[#FDF8F0] text-[#2B2118] overflow-hidden">
      {/* Thanh đầu trang gọn nhẹ */}
      <header className="h-14 shrink-0 border-b border-[#E6D5BE] bg-[#FFFDF9] px-3 sm:px-4 flex items-center justify-between gap-2 z-30">
        <div className="flex items-center gap-2 min-w-0">
          <MotherHenLogo size={34} className="shrink-0" />
          <div className="min-w-0">
            <p className="font-display font-bold text-sm sm:text-base leading-tight text-[#2B2118] truncate">
              {exam.shortTitle} · {draft.studentName}
            </p>
            <p className="text-[11px] text-[#6B5847] truncate">
              Lớp {draft.studentClass} · Đã làm{' '}
              <span className="font-mono tabular-nums font-semibold text-[#2B2118]">
                {answeredCount}/{exam.totalQuestions}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Nút A- / A+ tăng giảm cỡ chữ */}
          <div className="flex items-center rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] p-0.5">
            <button
              type="button"
              onClick={() => adjustFontSize(-1)}
              disabled={fontSizePx <= 14}
              aria-label="Giảm cỡ chữ"
              title="Giảm cỡ chữ (A-)"
              className="h-8 px-2 rounded-lg text-xs font-bold text-[#2B2118] hover:bg-[#EFE3D0] disabled:opacity-35 inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>A</span>
              <Minus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => adjustFontSize(1)}
              disabled={fontSizePx >= 22}
              aria-label="Tăng cỡ chữ"
              title="Tăng cỡ chữ (A+)"
              className="h-8 px-2 rounded-lg text-xs font-bold text-[#2B2118] hover:bg-[#EFE3D0] disabled:opacity-35 inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>A</span>
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Đồng hồ đếm ngược 90 phút */}
          <div
            className={`h-9 px-2.5 sm:px-3 rounded-xl font-mono text-sm font-bold tabular-nums inline-flex items-center gap-1.5 border ${
              isUrgent5
                ? 'bg-[#FFF4F2] border-[#DC2626] text-[#B91C1C]'
                : isWarning10
                  ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]'
                  : 'bg-[#FAF3E8] border-[#E6D5BE] text-[#2B2118]'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span>{formatClock(remainingSec)}</span>
          </div>

          {/* Nút Nộp bài */}
          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="h-9 px-3 sm:px-4 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Nộp bài</span>
          </button>
        </div>
      </header>

      {/* Cảnh báo còn 10 phút / 5 phút */}
      {timeBanner && (
        <div
          role="alert"
          className={`shrink-0 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 border-b ${
            isUrgent5
              ? 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
              : 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {timeBanner}
          </span>
          <button
            type="button"
            onClick={() => setTimeBanner(null)}
            aria-label="Đóng thông báo"
            className="p-1 rounded hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Khung làm bài chính: Desktop (>=1024px) 82% Đề thi + 18% Phiếu đáp án (<20%) */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* CỘT TRÁI (82% trên desktop, 100% trên mobile): Điều hướng phần + Audio bền vững + Nội dung đề */}
        <div className="flex-1 min-h-0 lg:w-[82%] lg:flex-none flex flex-col overflow-hidden">
          {/* Thanh chọn phần Listening / Reading & các bài con */}
          <div className="shrink-0 border-b border-[#E6D5BE] bg-[#FAF3E8]/80 px-3 sm:px-4 py-2 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {exam.sections.map((sec) => {
                const isActive = sec.id === currentSection.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleSelectSection(sec.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C85A32] text-white'
                        : 'bg-[#FFFDF9] text-[#5A4635] border border-[#E6D5BE] hover:bg-[#F5EBDC]'
                    }`}
                  >
                    {sec.id === 'listening' ? (
                      <Headphones className="w-4 h-4" />
                    ) : (
                      <BookOpen className="w-4 h-4" />
                    )}
                    <span>{sec.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Thanh chọn nhóm câu / bài đọc trong phần hiện tại */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 warm-scroll">
              {currentSection.groups.map((grp) => {
                const isSelected = grp.id === currentGroup.id;
                const grpAnswered = grp.questions.filter((q) => draft.answers[String(q.number)]).length;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => handleSelectGroup(currentSection.id, grp.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2B2118] text-white'
                        : 'bg-[#FFFDF9] text-[#5A4635] border border-[#E6D5BE] hover:bg-[#F5EBDC]'
                    }`}
                  >
                    {grp.shortTitle || grp.title}{' '}
                    <span className="font-mono text-[11px] opacity-80">
                      ({grpAnswered}/{grp.questions.length})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trình phát file nghe bền vững (luôn mount trong DOM để không mất vị trí khi chuyển phần) */}
          <div className="shrink-0 px-3 sm:px-4 pt-2.5">
            <PersistentAudioPlayer
              audioUrl={exam.audioUrl}
              initialTime={draft.audioTime}
              isListeningTabActive={currentSection.id === 'listening'}
              onTimePersist={handleAudioTimePersist}
            />
          </div>

          {/* Vùng hiển thị đề:
              - Nếu nhóm có bài đọc (passage):
                + Desktop (>=1024px): 2 cột độc lập (Bài đọc trái | Thanh kéo chỉnh độ rộng | Câu hỏi phải)
                + Mobile (<1024px): Bài đọc nửa trên (cuộn độc lập) | Câu hỏi nửa dưới (cuộn độc lập)
              - Nếu nhóm không có bài đọc (Listening, Sắp xếp 44–51): 1 cột cuộn thoáng */}
          {hasPassage ? (
            <>
              {/* DESKTOP (>= 1024px): 2 cột cuộn độc lập + thanh kéo chỉnh độ rộng */}
              <div
                ref={splitContainerRef}
                className={`hidden lg:flex flex-1 min-h-0 px-4 pb-3 pt-1 overflow-hidden ${
                  isResizing ? 'select-none cursor-col-resize' : ''
                }`}
              >
                {/* Cột Bài đọc bên trái */}
                <div
                  style={{ width: `${passageWidthPct}%` }}
                  className="h-full overflow-y-auto warm-scroll rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-5 pr-4"
                >
                  {currentGroup.passageTitle && (
                    <h2 className="font-display font-bold text-xl text-[#2B2118] mb-1">
                      {currentGroup.passageTitle}
                    </h2>
                  )}
                  {currentGroup.sourceNote && (
                    <p className="text-xs italic text-[#8C7762] mb-3">{currentGroup.sourceNote}</p>
                  )}
                  <FormattedPassage text={currentGroup.passage!} fontSizePx={fontSizePx} />
                </div>

                {/* Thanh kéo chỉnh độ rộng giữa bài đọc và câu hỏi */}
                <div
                  role="separator"
                  aria-orientation="vertical"
                  aria-label="Kéo để chỉnh độ rộng cột bài đọc và câu hỏi"
                  title="Kéo sang trái/phải để chỉnh độ rộng bài đọc"
                  onPointerDown={() => setIsResizing(true)}
                  className="w-3.5 shrink-0 flex items-center justify-center cursor-col-resize group"
                >
                  <div className="w-1 h-16 rounded-full bg-[#DEC9AC] group-hover:bg-[#C85A32] transition-colors flex items-center justify-center">
                    <GripVertical className="w-3.5 h-3.5 text-[#8C7762] group-hover:text-[#C85A32]" />
                  </div>
                </div>

                {/* Cột Câu hỏi bên phải */}
                <div
                  style={{ width: `${100 - passageWidthPct}%` }}
                  className="h-full overflow-y-auto warm-scroll pl-1 pr-1"
                >
                  {renderQuestionsList()}
                </div>
              </div>

              {/* MOBILE & TABLET (< 1024px): Bài đọc nửa trên, Câu hỏi nửa dưới, 2 nửa cuộn độc lập */}
              <div className="flex lg:hidden flex-1 min-h-0 flex-col px-3 pb-2 overflow-hidden">
                {/* Nửa trên: Bài đọc cuộn độc lập */}
                <div
                  style={{ height: `${mobilePassageHeightPct}%` }}
                  className="shrink-0 overflow-y-auto warm-scroll rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-3.5"
                >
                  {currentGroup.passageTitle && (
                    <h2 className="font-display font-bold text-base text-[#2B2118] mb-1">
                      {currentGroup.passageTitle}
                    </h2>
                  )}
                  {currentGroup.sourceNote && (
                    <p className="text-[11px] italic text-[#8C7762] mb-2">{currentGroup.sourceNote}</p>
                  )}
                  <FormattedPassage text={currentGroup.passage!} fontSizePx={fontSizePx} />
                </div>

                {/* Thanh chuyển nhanh tỷ lệ đọc / làm câu hỏi trên điện thoại */}
                <div className="shrink-0 py-1.5 flex items-center justify-between gap-2 text-[11px] text-[#6B5847]">
                  <span className="font-semibold">Bài đọc ở trên · Câu hỏi ở dưới (cuộn riêng)</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setMobilePassageHeightPct(35)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-semibold cursor-pointer ${
                        mobilePassageHeightPct === 35
                          ? 'bg-[#2B2118] text-white border-[#2B2118]'
                          : 'bg-[#FFFDF9] border-[#E6D5BE]'
                      }`}
                    >
                      Thu gọn bài
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobilePassageHeightPct(46)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-semibold cursor-pointer ${
                        mobilePassageHeightPct === 46
                          ? 'bg-[#2B2118] text-white border-[#2B2118]'
                          : 'bg-[#FFFDF9] border-[#E6D5BE]'
                      }`}
                    >
                      50/50
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobilePassageHeightPct(60)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-semibold cursor-pointer ${
                        mobilePassageHeightPct === 60
                          ? 'bg-[#2B2118] text-white border-[#2B2118]'
                          : 'bg-[#FFFDF9] border-[#E6D5BE]'
                      }`}
                    >
                      Đọc rộng
                    </button>
                  </div>
                </div>

                {/* Nửa dưới: Câu hỏi cuộn độc lập */}
                <div className="flex-1 min-h-0 overflow-y-auto warm-scroll pt-1">
                  {renderQuestionsList()}
                </div>
              </div>
            </>
          ) : (
            /* Nhóm không có bài đọc (Listening & Sắp xếp câu): 1 cột cuộn thoải mái */
            <div className="flex-1 min-h-0 overflow-y-auto warm-scroll px-3 sm:px-4 pb-4 pt-1">
              <div className="max-w-3xl mx-auto">{renderQuestionsList()}</div>
            </div>
          )}
        </div>

        {/* CỘT PHẢI DESKTOP (>= 1024px): Phiếu đáp án rộng đúng 18% (luôn nhỏ hơn 20%) */}
        <aside
          aria-label="Phiếu đáp án"
          className="hidden lg:flex lg:w-[18%] lg:flex-none h-full border-l border-[#E6D5BE] bg-[#FFFDF9] flex-col overflow-hidden"
        >
          <AnswerSheet
            exam={exam}
            answers={draft.answers}
            flagged={draft.flagged}
            activeQuestion={activeQuestion}
            compact
            onSelectAnswer={handleSelectAnswer}
            onToggleFlag={handleToggleFlag}
            onJumpToQuestion={handleJumpToQuestion}
          />
        </aside>
      </div>

      {/* Thanh đáy trên điện thoại: mở ngăn kéo Phiếu đáp án */}
      <div className="lg:hidden shrink-0 h-14 border-t border-[#E6D5BE] bg-[#FFFDF9] px-3 flex items-center justify-between gap-2 z-30">
        <button
          type="button"
          onClick={() => setShowMobileSheet(true)}
          className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DEC9AC] bg-[#FAF3E8] text-[#2B2118] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <ListChecks className="w-4 h-4 text-[#C85A32]" />
          <span>
            Phiếu đáp án ({answeredCount}/{exam.totalQuestions})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShowSubmitModal(true)}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Nộp bài</span>
        </button>
      </div>

      {/* Ngăn kéo Phiếu đáp án dưới đáy cho điện thoại */}
      {showMobileSheet && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/45">
          <button
            type="button"
            aria-label="Đóng phiếu đáp án"
            onClick={() => setShowMobileSheet(false)}
            className="flex-1 w-full cursor-default"
          />
          <div className="h-[78dvh] bg-[#FFFDF9] rounded-t-3xl border-t border-[#E6D5BE] flex flex-col overflow-hidden shadow-xl">
            <div className="px-4 py-3 border-b border-[#E6D5BE] flex items-center justify-between bg-[#FAF3E8]">
              <div>
                <p className="font-bold text-base text-[#2B2118]">Phiếu chọn đáp án (80 câu)</p>
                <p className="text-xs text-[#6B5847]">
                  Bấm vào số câu để chuyển ngay tới câu hỏi đó
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMobileSheet(false)}
                aria-label="Đóng"
                className="w-10 h-10 rounded-xl bg-[#FFFDF9] border border-[#E6D5BE] flex items-center justify-center text-[#2B2118] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              <AnswerSheet
                exam={exam}
                answers={draft.answers}
                flagged={draft.flagged}
                activeQuestion={activeQuestion}
                onSelectAnswer={handleSelectAnswer}
                onToggleFlag={handleToggleFlag}
                onJumpToQuestion={handleJumpToQuestion}
              />
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận nộp bài (báo rõ số câu còn bỏ trống theo từng phần) */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#E6D5BE] bg-[#FFFDF9] p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="submit-confirm-title" className="font-display font-bold text-xl text-[#2B2118]">
                  Xác nhận nộp bài?
                </h2>
                <p className="text-sm text-[#6B5847] mt-1">
                  Sau khi nộp, em sẽ xem ngay điểm, đáp án chi tiết 80 câu và toàn bộ bài ôn tập.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                aria-label="Đóng"
                className="w-9 h-9 rounded-xl hover:bg-[#FAF3E8] flex items-center justify-center text-[#6B5847] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#E6D5BE] bg-[#FAF3E8] p-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#5A4635]">Tổng số câu đã chọn:</span>
                <strong className="font-mono tabular-nums text-[#2B2118]">
                  {answeredCount}/{exam.totalQuestions}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5A4635]">Số câu còn bỏ trống:</span>
                <strong
                  className={`font-mono tabular-nums ${
                    totalUnanswered > 0 ? 'text-[#C85A32]' : 'text-[#2E7D52]'
                  }`}
                >
                  {totalUnanswered} câu
                </strong>
              </div>

              <div className="pt-2 border-t border-[#E6D5BE] space-y-1.5">
                {sectionUnansweredStats.map((stat) => (
                  <div key={stat.id} className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#6B5847]">{stat.title}:</span>
                    <span className="font-mono tabular-nums text-[#2B2118]">
                      Đã làm {stat.answered}/{stat.total} ·{' '}
                      <strong className={stat.unanswered > 0 ? 'text-[#C85A32]' : 'text-[#2E7D52]'}>
                        Trống {stat.unanswered}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {draft.flagged.length > 0 && (
              <p className="text-xs text-[#92400E] bg-[#FEF3C7] border border-[#FCD34D] rounded-xl px-3 py-2">
                Em đang đánh dấu xem lại <strong>{draft.flagged.length} câu</strong> ({draft.flagged.sort((a, b) => a - b).join(', ')}).
              </p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DEC9AC] bg-[#FFFDF9] hover:bg-[#FAF3E8] text-sm font-semibold text-[#2B2118] cursor-pointer"
              >
                Quay lại kiểm tra
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitModal(false);
                  onSubmitExam('manual');
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white text-sm font-bold cursor-pointer"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
