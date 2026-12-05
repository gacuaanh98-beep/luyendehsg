import { AlertCircle, BookOpenCheck, Quote } from 'lucide-react';
import type { ExamData } from '../../types/exam.ts';

interface GrammarTabProps {
  exam: ExamData;
}

export function GrammarTab({ exam }: GrammarTabProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display font-bold text-xl text-[#2B2118] flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-[#C85A32]" />
          <span>Điểm ngữ pháp trọng tâm trong đề ({exam.grammar.length} chuyên đề)</span>
        </h2>
        <p className="text-sm text-[#6B5847] mt-0.5">
          Tổng hợp công thức, cách dùng, câu dẫn trực tiếp trong đề HSG và các bẫy học sinh hay nhầm nhất.
        </p>
      </div>

      <div className="space-y-4">
        {exam.grammar.map((point, index) => (
          <article
            key={point.id}
            className="rounded-2xl border border-[#E6D5BE] bg-[#FFFDF9] p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#F0E3D1]">
              <h3 className="font-bold text-base sm:text-[17px] text-[#2B2118]">
                <span className="font-mono text-[#C85A32] mr-2">0{index + 1}.</span>
                {point.title}
              </h3>
              <span className="text-xs font-semibold text-[#8C7762]">{point.questionRef}</span>
            </div>

            <div className="rounded-xl bg-[#FEF9EE] border border-[#E6C57B] px-3.5 py-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#92400E] mb-0.5">
                Công thức / Cấu trúc
              </p>
              <p className="font-mono text-xs sm:text-sm font-semibold text-[#2B2118] leading-relaxed">
                {point.formula}
              </p>
            </div>

            <div className="space-y-1 text-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-[#5A4635]">Cách dùng</p>
              <p className="text-[#2B2118] leading-relaxed">{point.usageVi}</p>
            </div>

            <div className="rounded-xl bg-[#FAF3E8] border border-[#E6D5BE] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm">
              <Quote className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#2B2118] text-xs mb-0.5">Câu xuất hiện trong đề:</p>
                <p className="italic text-[#3D2F23] leading-relaxed">{point.examSentence}</p>
              </div>
            </div>

            <div className="rounded-xl bg-[#FFF4F2] border border-[#E6B2A6] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-[#7F1D1D]">
              <AlertCircle className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Lỗi thường gặp:</strong> {point.commonMistakesVi}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
