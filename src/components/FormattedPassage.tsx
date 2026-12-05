import { Fragment } from 'react';

interface FormattedPassageProps {
  text: string;
  fontSizePx?: number;
}

/**
 * Hiển thị đoạn văn tiếng Anh an toàn bằng React element thuần (không dùng dangerouslySetInnerHTML).
 * Hỗ trợ **in đậm**, __gạch chân__, gạch đầu dòng • và vị trí chèn câu [I]–[IV].
 */
function renderInlineTokens(line: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\[(?:I|II|III|IV)\])/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#2B2118]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <span
          key={idx}
          className="underline decoration-[#C85A32] decoration-2 underline-offset-4 font-medium text-[#2B2118]"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    if (/^\[(?:I|II|III|IV)\]$/.test(part)) {
      return (
        <span key={idx} className="font-mono font-bold text-[#C85A32] mx-0.5">
          {part}
        </span>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

const FONT_SIZE_CLASS_MAP: Record<number, string> = {
  14: 'text-[14px] leading-[1.72]',
  15: 'text-[15px] leading-[1.74]',
  16: 'text-[16px] leading-[1.76]',
  17: 'text-[17px] leading-[1.78]',
  18: 'text-[18px] leading-[1.8]',
  19: 'text-[19px] leading-[1.82]',
  20: 'text-[20px] leading-[1.84]',
  21: 'text-[21px] leading-[1.85]',
  22: 'text-[22px] leading-[1.86]',
};

export function FormattedPassage({ text, fontSizePx = 16 }: FormattedPassageProps) {
  const blocks = text.split(/\n\n+/);
  const clamped = Math.max(14, Math.min(22, Math.round(fontSizePx)));
  const sizeClass = FONT_SIZE_CLASS_MAP[clamped] ?? 'text-[16px] leading-[1.76]';

  return (
    <div className={`space-y-3.5 text-[#2B2118] ${sizeClass}`}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n');
        return (
          <div key={bIdx} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;
              if (trimmed.startsWith('•')) {
                return (
                  <p key={lIdx} className="pl-5 -indent-3.5 text-[#2B2118]">
                    {renderInlineTokens(trimmed)}
                  </p>
                );
              }
              return (
                <p key={lIdx} className="text-[#2B2118]">
                  {renderInlineTokens(trimmed)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
