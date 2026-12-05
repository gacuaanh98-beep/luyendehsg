import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Home,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import type { ExamData, PracticeProgressScore, SubmissionResult } from '../types/exam.ts';
import { MotherHenLogo } from './MotherHenLogo.tsx';
import { AnswerReviewTab } from './review/AnswerReviewTab.tsx';
import { GrammarTab } from './review/GrammarTab.tsx';
import { ReadingFlowTab } from './review/ReadingFlowTab.tsx';
import { SummaryCardTab } from './review/SummaryCardTab.tsx';
import { VocabularyTab } from './review/VocabularyTab.tsx';

type ReviewTabKey = 'answers' | 'vocabulary' | 'grammar' | 'reading-flow' | 'summary';

interface SubmissionResultViewProps {
  exam: ExamData;
  submission: SubmissionResult;
  onRetrySend: () => void;
  onUpdatePracticeScore: (field: 'vocabScore' | 'readingFlowScore', score: PracticeProgressScore) => void;
  onBackHome: () => void;
}

export function SubmissionResultView({
  exam,
  submission,
  onRetrySend,
  onUpdatePracticeScore,
  onBackHome,
}: SubmissionResultViewProps) {
  const [activeTab, setActiveTab] = useState<ReviewTabKey>('answers');

  const tabs: Array<{ id: ReviewTabKey; label: string; icon: typeof ClipboardCheck }> = [
    { id: 'answers', label: 'Đáp án', icon: ClipboardCheck },
    { id: 'vocabulary', label: 'Từ vựng', icon: BookMarked },
    { id: 'grammar', label: 'Ngữ pháp', icon: BookOpenCheck },
    { id: 'reading-flow', label: 'Mạch bài đọc', icon: GitBranch },
    { id: 'summary', label: 'Tổng kết', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-[#FDF8F0] text-[#2B2118] flex flex-col">
      {/* Header gọn */}
      <header className="sticky top-0 z-30 border-b border-[#E6D5BE] bg-[#FFFDF9]/95 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <MotherHenLogo size={36} className="shrink-0" />
            <div className="min-w-0">
              <p className="font-display font-bold text-base leading-tight text-[#2B2118] truncate">
                {submission.studentName} · Lớp {submission.studentClass}
              </p>
              <p className="text-xs text-[#6B5847] truncate">
                {submission.examShortTitle} ·{' '}
                <strong className="font-mono tabular-nums text-[#C85A32]">
                  {submission.totalScore}/{submission.totalQuestions}
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-xs sm:text-sm font-semibold text-[#2B2118] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Trang đầu</span>
          </button>
        </div>

        {/* Thanh 5 tab ôn tập sau nộp bài */}
        <nav
          aria-label="Các mục ôn tập sau nộp bài"
          className="border-t border-[#F0E3D1] bg-[#FAF3E8]/90"
        >
          <div className="max-w-5xl mx-auto px-2 sm:px-6 flex items-center gap-1 overflow-x-auto warm-scroll py-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#C85A32] text-white'
                      : 'text-[#5A4635] hover:bg-[#EFE3D0]/70'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-5 space-y-5">
        {/* Trạng thái gửi kết quả về Google Apps Script (chỉ báo thành công khi phản hồi là "OK") */}
        {submission.appsScriptStatus === 'sending' && (
          <div className="rounded-2xl border border-[#E6C57B] bg-[#FEF9EE] px-4 py-3 flex items-center gap-2.5 text-sm text-[#8C5B15]">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>Đang gửi kết quả bài làm lên hệ thống của cô... Em vẫn có thể xem đáp án ngay bây giờ.</span>
          </div>
        )}

        {submission.appsScriptStatus === 'sent' && (
          <div className="rounded-2xl border border-[#2E7D52]/40 bg-[#E9F6EE] px-4 py-3 flex items-center gap-2.5 text-sm text-[#1B4D32] font-semibold">
            <CheckCircle2 className="w-5 h-5 text-[#2E7D52] shrink-0" />
            <span>Đã gửi thành công kết quả bài làm của em lên hệ thống!</span>
          </div>
        )}

        {submission.appsScriptStatus === 'failed' && (
          <div
            role="alert"
            className="rounded-2xl border border-[#E6B2A6] bg-[#FFF4F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-sm text-[#7F1D1D]">
              <AlertTriangle className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-bold">
                  Chưa gửi được kết quả ({submission.appsScriptErrorCode || 'LỖI_GỬI_BÀI'})
                </p>
                <p className="text-xs sm:text-sm text-[#8C3B2B]">
                  {submission.appsScriptErrorMessage ||
                    'Có lỗi kết nối khi gửi bài. Bài làm của em vẫn được lưu nguyên trên máy, em vẫn xem được tất cả đáp án và bấm "Gửi lại" khi mạng ổn định.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRetrySend}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Gửi lại</span>
            </button>
          </div>
        )}

        {/* Nội dung 5 tab */}
        {activeTab === 'answers' && <AnswerReviewTab exam={exam} submission={submission} />}
        {activeTab === 'vocabulary' && (
          <VocabularyTab
            exam={exam}
            onScoreChange={(score) => onUpdatePracticeScore('vocabScore', score)}
          />
        )}
        {activeTab === 'grammar' && <GrammarTab exam={exam} />}
        {activeTab === 'reading-flow' && (
          <ReadingFlowTab
            exam={exam}
            onScoreChange={(score) => onUpdatePracticeScore('readingFlowScore', score)}
          />
        )}
        {activeTab === 'summary' && <SummaryCardTab submission={submission} />}
      </main>
    </div>
  );
}
