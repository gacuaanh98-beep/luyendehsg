import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { ExamData, ExamDraft, SubmissionResult } from '../types/exam.ts';
import { MotherHenLogo } from './MotherHenLogo.tsx';

interface StudentHomeProps {
  exams: ExamData[];
  initialName: string;
  initialClass: string;
  savedDraft: ExamDraft | null;
  lastSubmission: SubmissionResult | null;
  onStartExam: (exam: ExamData, studentName: string, studentClass: string) => void;
  onResumeDraft: (draft: ExamDraft) => void;
  onDiscardDraft: () => void;
  onOpenLastSubmission: () => void;
}

function formatRemaining(endAt: number): string {
  const diffSec = Math.max(0, Math.floor((endAt - Date.now()) / 1000));
  const mins = Math.floor(diffSec / 60);
  const secs = diffSec % 60;
  return `${mins} phút ${String(secs).padStart(2, '0')} giây`;
}

export function StudentHome({
  exams,
  initialName,
  initialClass,
  savedDraft,
  lastSubmission,
  onStartExam,
  onResumeDraft,
  onDiscardDraft,
  onOpenLastSubmission,
}: StudentHomeProps) {
  const [studentName, setStudentName] = useState(initialName);
  const [studentClass, setStudentClass] = useState(initialClass);
  const [selectedExamId, setSelectedExamId] = useState(exams[0]?.id ?? '');
  const [formError, setFormError] = useState<string | null>(null);

  const selectedExam = exams.find((e) => e.id === selectedExamId) ?? exams[0];
  const draftExam = savedDraft ? exams.find((e) => e.id === savedDraft.examId) : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanClass = studentClass.trim();

    if (!cleanName) {
      setFormError('Em vui lòng nhập đầy đủ Tên (Name) trước khi bắt đầu.');
      return;
    }
    if (!cleanClass) {
      setFormError('Em vui lòng nhập Lớp (Class) trước khi bắt đầu.');
      return;
    }
    if (!selectedExam) {
      setFormError('Chưa có đề nào được chọn.');
      return;
    }

    setFormError(null);
    onStartExam(selectedExam, cleanName, cleanClass);
  };

  return (
    <div className="min-h-screen bg-[#FDF8F0] text-[#2B2118] flex flex-col">
      {/* Header gọn nhẹ, chỉ dành cho học sinh */}
      <header className="border-b border-[#E6D5BE] bg-[#FFFDF9]/95 sticky top-0 z-20 backdrop-blur-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MotherHenLogo size={42} className="shrink-0" />
            <div className="min-w-0">
              <p className="font-display font-bold text-lg sm:text-xl leading-tight text-[#2B2118] truncate">
                Anh&apos;s Corner
              </p>
              <p className="text-xs text-[#6B5847] truncate">
                Góc luyện đề HSG Tiếng Anh · Nhẹ &amp; tối ưu cho điện thoại
              </p>
            </div>
          </div>

          {lastSubmission && (
            <button
              type="button"
              onClick={onOpenLastSubmission}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E6D5BE] bg-[#FDF8F0] hover:bg-[#F5EBDC] text-xs sm:text-sm font-semibold text-[#2B2118] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {lastSubmission.appsScriptStatus === 'failed' ? (
                <AlertTriangle className="w-4 h-4 text-[#C85A32]" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#2E7D52]" />
              )}
              <span>Xem bài vừa nộp</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-6">
        {/* Cảnh báo khôi phục bài đang làm dở */}
        {savedDraft && draftExam && (
          <section className="rounded-2xl border border-[#E6C57B] bg-[#FEF9EE] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#92400E]">
                Bài làm đang tự lưu trên máy
              </p>
              <p className="font-bold text-base text-[#2B2118]">
                {savedDraft.studentName} · Lớp {savedDraft.studentClass}
              </p>
              <p className="text-sm text-[#6B5847]">
                {draftExam.shortTitle} · Đã chọn{' '}
                <strong className="font-mono tabular-nums text-[#2B2118]">
                  {Object.keys(savedDraft.answers).length}/{draftExam.totalQuestions}
                </strong>{' '}
                câu · Còn{' '}
                <strong className="font-mono tabular-nums text-[#C85A32]">
                  {formatRemaining(savedDraft.endAt)}
                </strong>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onResumeDraft(savedDraft)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-semibold text-sm inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm tiếp bài</span>
              </button>
              <button
                type="button"
                onClick={onDiscardDraft}
                aria-label="Xóa bản nháp cũ"
                title="Xóa bản nháp"
                className="min-h-[44px] w-11 rounded-xl border border-[#E6D5BE] bg-[#FFFDF9] hover:bg-[#F5EBDC] text-[#6B5847] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Nhắc nhở nếu bài nộp trước chưa gửi được về bảng điểm */}
        {lastSubmission && lastSubmission.appsScriptStatus === 'failed' && (
          <section className="rounded-2xl border border-[#E6B2A6] bg-[#FFF4F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-sm text-[#7F1D1D]">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#C85A32]" />
              <div>
                <p className="font-bold">Bài nộp gần nhất chưa gửi được lên hệ thống ({lastSubmission.appsScriptErrorCode || 'Lỗi mạng'})</p>
                <p className="text-xs sm:text-sm text-[#8C3B2B] mt-0.5">
                  Điểm và bài làm của {lastSubmission.studentName} vẫn được giữ an toàn trên máy. Em mở lại để bấm &ldquo;Gửi lại&rdquo; nhé.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenLastSubmission}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Mở &amp; Gửi lại
            </button>
          </section>
        )}

        {/* Khối giới thiệu ấm áp + Form bắt đầu */}
        <section className="rounded-3xl border border-[#E6D5BE] bg-[#FFFDF9] p-5 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-[#F0E3D1]">
            <MotherHenLogo size={64} className="shrink-0" />
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#2B2118] tracking-tight">
                Chào mừng em đến với Anh&apos;s Corner
              </h1>
              <p className="text-sm sm:text-base text-[#6B5847] mt-1 leading-relaxed">
                Luyện lại các đề thi HSG Tiếng Anh trọn bộ 80 câu (Nghe &amp; Đọc hiểu), tự lưu bài khi mạng chập chờn và ôn sâu đáp án, từ vựng, ngữ pháp cùng mạch bài đọc ngay sau khi nộp.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
            {/* Thông tin học sinh */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="student-name" className="block text-sm font-semibold text-[#2B2118] mb-1.5">
                  Tên (Name) <span className="text-[#C85A32]">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  maxLength={80}
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[#DEC9AC] bg-[#FDF8F0] text-[#2B2118] text-base placeholder:text-[#9C8772] focus:bg-[#FFFDF9] focus:border-[#C85A32] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="student-class" className="block text-sm font-semibold text-[#2B2118] mb-1.5">
                  Lớp (Class) <span className="text-[#C85A32]">*</span>
                </label>
                <input
                  id="student-class"
                  type="text"
                  required
                  maxLength={32}
                  value={studentClass}
                  onChange={(e) => {
                    setStudentClass(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Ví dụ: 12A1 hoặc Đội tuyển HSG"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[#DEC9AC] bg-[#FDF8F0] text-[#2B2118] text-base placeholder:text-[#9C8772] focus:bg-[#FFFDF9] focus:border-[#C85A32] transition-colors"
                />
              </div>
            </div>

            {/* Danh sách chọn đề */}
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#2B2118]">
                Chọn đề luyện tập <span className="text-[#C85A32]">*</span>
              </p>

              <div className="space-y-3">
                {exams.map((exam) => {
                  const isSelected = selectedExam?.id === exam.id;
                  return (
                    <label
                      key={exam.id}
                      className={`block rounded-2xl border p-4 cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-[#C85A32] bg-[#FEF9EE] ring-1 ring-[#C85A32]/30'
                          : 'border-[#E6D5BE] bg-[#FDF8F0]/60 hover:bg-[#FAF2E6]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="selected-exam"
                          value={exam.id}
                          checked={isSelected}
                          onChange={() => setSelectedExamId(exam.id)}
                          className="mt-1 w-4 h-4 accent-[#C85A32] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-base sm:text-[17px] text-[#2B2118] leading-snug">
                            {exam.title}
                          </p>
                          <p className="text-xs sm:text-sm text-[#6B5847] mt-1">
                            {exam.subtitle}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#5A4635]">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-[#C85A32]" />
                              <span className="font-mono tabular-nums font-semibold">{exam.durationMinutes}</span> phút
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Headphones className="w-4 h-4 text-[#C85A32]" />
                              Listening: <strong className="font-mono tabular-nums">{exam.listeningCount}</strong> câu
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-[#C85A32]" />
                              Reading &amp; UoE: <strong className="font-mono tabular-nums">{exam.readingCount}</strong> câu
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-sm font-medium text-[#991B1B] bg-[#FFF4F2] border border-[#E6B2A6] rounded-xl px-4 py-2.5">
                {formError}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#6B5847] leading-relaxed">
                Bài làm được tự động lưu trên máy. Nếu tải lại trang hoặc rớt mạng, đáp án và giờ thi vẫn được giữ nguyên.
              </p>
              <button
                type="submit"
                className="min-h-[48px] px-7 py-3 rounded-xl bg-[#C85A32] hover:bg-[#A94724] text-white font-bold text-base inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-xs"
              >
                <span>Bắt đầu</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </section>

        {/* Hướng dẫn ngắn gọn, dễ đọc cho học sinh */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-sm">
          <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4">
            <p className="font-bold text-[#2B2118]">1. Nghe chủ động</p>
            <p className="text-[#6B5847] mt-1 leading-relaxed text-xs sm:text-sm">
              Bấm &ldquo;Mở file nghe&rdquo; khi đã sẵn sàng. Chuyển sang phần Reading không làm mất vị trí đang nghe.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4">
            <p className="font-bold text-[#2B2118]">2. Đọc bài thoải mái</p>
            <p className="text-[#6B5847] mt-1 leading-relaxed text-xs sm:text-sm">
              Bài đọc và câu hỏi cuộn độc lập, có nút chỉnh cỡ chữ A-/A+ và phiếu đáp án đồng bộ theo từng câu.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4">
            <p className="font-bold text-[#2B2118]">3. Ôn tập trọn gói</p>
            <p className="text-[#6B5847] mt-1 leading-relaxed text-xs sm:text-sm">
              Nộp bài xong xem ngay giải thích 80 câu, học từ vựng có bài tập, ngữ pháp, mạch bài đọc và phiếu tổng kết.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
