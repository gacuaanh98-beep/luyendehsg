import { Heart } from 'lucide-react';
import type { SubmissionResult } from '../../types/exam.ts';
import { MotherHenLogo } from '../MotherHenLogo.tsx';

interface SummaryCardTabProps {
  submission: SubmissionResult;
}

function formatDateTimeVi(isoString: string): string {
  try {
    const d = new Date(isoString);
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
}

function getEncouragementMessage(score: number, total: number): string {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.85) {
    return 'Xuất sắc quá! Em đang làm chủ rất vững kiến thức HSG. Giữ vững phong độ và ôn nốt vài câu nhỏ còn sót nhé!';
  }
  if (ratio >= 0.7) {
    return 'Rất đáng khen! Em đã có nền tảng chắc chắn. Xem kỹ giải thích các câu sai và từ vựng sẽ giúp em bứt phá điểm rất nhanh!';
  }
  if (ratio >= 0.5) {
    return 'Cố lên em nhé! Đề HSG nhiều bẫy hay, mỗi câu em sửa kỹ hôm nay là một bước tiến vững chắc cho kỳ thi sắp tới.';
  }
  return 'Thật tốt vì em đã kiên trì hoàn thành trọn bộ 80 câu! Hãy học kỹ tab Từ vựng, Ngữ pháp và Mạch bài đọc rồi luyện lại, điểm sẽ tăng rõ rệt!';
}

/**
 * Trang Tổng kết gói gọn trong MỘT màn hình điện thoại để học sinh chụp ảnh lưu/gửi cô.
 */
export function SummaryCardTab({ submission }: SummaryCardTabProps) {
  const listening = submission.sectionScores.find((s) => s.sectionId === 'listening');
  const reading = submission.sectionScores.find((s) => s.sectionId === 'reading');

  return (
    <div className="flex flex-col items-center py-1">
      <section className="w-full max-w-[400px] rounded-3xl border-2 border-[#E6C57B] bg-gradient-to-b from-[#FFFDF9] to-[#FEF7EA] p-4 sm:p-5 shadow-sm space-y-3.5">
        {/* Đầu phiếu: Logo gà mẹ + thương hiệu + mã bài */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFE0C7]">
          <div className="flex items-center gap-2.5 min-w-0">
            <MotherHenLogo size={44} className="shrink-0" />
            <div className="min-w-0">
              <p className="font-display font-bold text-lg leading-tight text-[#2B2118]">
                Anh&apos;s Corner
              </p>
              <p className="text-[11px] font-semibold text-[#8C5B15]">
                Phiếu tổng kết luyện đề HSG
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#6B5847] bg-[#F5EBDC] px-2 py-1 rounded-lg shrink-0">
            {submission.submissionCode}
          </span>
        </div>

        {/* Thông tin học sinh & đề */}
        <div className="space-y-1 text-xs sm:text-sm">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[#6B5847]">Học sinh:</span>
            <strong className="text-[#2B2118] text-right truncate">
              {submission.studentName} · Lớp {submission.studentClass}
            </strong>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[#6B5847] shrink-0">Đề thi:</span>
            <span className="font-semibold text-[#2B2118] text-right truncate">
              {submission.examTitle}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[#6B5847]">Nộp lúc:</span>
            <span className="font-mono text-xs text-[#2B2118] tabular-nums">
              {formatDateTimeVi(submission.submittedAt)} · {submission.elapsedMinutes} phút
            </span>
          </div>
        </div>

        {/* Điểm chính */}
        <div className="rounded-2xl bg-[#FFFDF9] border border-[#E6D5BE] p-3.5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8C7762]">
            Điểm bài thi
          </p>
          <p className="font-mono text-4xl font-bold tabular-nums text-[#C85A32] leading-tight mt-0.5">
            {submission.totalScore}
            <span className="text-xl text-[#8C7762]">/{submission.totalQuestions}</span>
          </p>
          <p className="text-xs text-[#5A4635] mt-1 font-mono tabular-nums">
            Listening {listening ? `${listening.correct}/${listening.total}` : '—'} · Reading &amp; UoE{' '}
            {reading ? `${reading.correct}/${reading.total}` : '—'}
          </p>
        </div>

        {/* Điểm ôn tập bổ sung: Từ vựng & Mạch bài đọc */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] p-2.5 text-center">
            <p className="text-[11px] font-semibold text-[#6B5847]">Bài tập Từ vựng</p>
            <p className="font-mono text-lg font-bold tabular-nums text-[#2B2118] mt-0.5">
              {submission.vocabScore
                ? `${submission.vocabScore.correct}/${submission.vocabScore.total}`
                : 'Chưa chấm'}
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] p-2.5 text-center">
            <p className="text-[11px] font-semibold text-[#6B5847]">Điền Mạch bài đọc</p>
            <p className="font-mono text-lg font-bold tabular-nums text-[#2B2118] mt-0.5">
              {submission.readingFlowScore
                ? `${submission.readingFlowScore.correct}/${submission.readingFlowScore.total}`
                : 'Chưa chấm'}
            </p>
          </div>
        </div>

        {/* Lời động viên */}
        <div className="rounded-2xl bg-[#FEF3C7]/75 border border-[#E6C57B] p-3 flex items-start gap-2">
          <Heart className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" fill="currentColor" />
          <p className="text-xs sm:text-[13px] text-[#4A3525] leading-relaxed font-medium">
            {getEncouragementMessage(submission.totalScore, submission.totalQuestions)}
          </p>
        </div>

        <p className="text-center text-[11px] text-[#8C7762]">
          Em có thể chụp màn hình phiếu này để lưu lại tiến bộ của mình.
        </p>
      </section>
    </div>
  );
}
