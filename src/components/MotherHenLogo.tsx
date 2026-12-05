interface MotherHenLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo tự vẽ bằng SVG: Chú gà mẹ dễ thương trong vòng tròn nắng ấm (Anh's Corner).
 */
export function MotherHenLogo({ className = '', size = 48 }: MotherHenLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logo chú gà mẹ Anh's Corner"
    >
      {/* Vòng tròn nắng ấm màu vàng kem */}
      <circle cx="40" cy="40" r="37" fill="#FEF3C7" stroke="#E6C57B" strokeWidth="2.2" />
      <circle cx="40" cy="40" r="31" fill="#FDE68A" fillOpacity="0.45" />

      {/* Đuôi lông tròn ấm áp bên phải */}
      <path
        d="M55 42C62 39 67 43 65 49C64 52 60 54 56 54"
        fill="#F6E6CF"
        stroke="#4A3525"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M57 46C63 45 66 49 63 54C61 57 57 57 53 56"
        fill="#F2D9B3"
        stroke="#4A3525"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Chân gà nhỏ màu cam đất */}
      <path
        d="M34 61V66M34 66L30 68M34 66L37 68.5M45 61V66M45 66L42 68.5M45 66L49 68"
        stroke="#C85A32"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Mào gà mẹ dễ thương màu cam đất */}
      <path
        d="M27 24C26 19 30.5 16.5 33.5 20C35.5 16 41 17 41.5 22C44 20 47.5 22.5 45.5 26.5"
        fill="#C85A32"
        stroke="#4A3525"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Thân và đầu chú gà mẹ tròn trịa màu kem ấm */}
      <path
        d="M22 39C22 28.5 28.5 22.5 36.5 22.5C43.5 22.5 47.5 27 48.5 33.5C54.5 35 60 40.5 59.5 48.5C59 57.5 51 62.5 40 62.5C28.5 62.5 22 56.5 22 47V39Z"
        fill="#FFFDF8"
        stroke="#4A3525"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Cánh gà mẹ ôm ấp ấm áp */}
      <path
        d="M35 44C41 42 50 44.5 52 50.5C53.2 54 49 57.5 42.5 57C37 56.6 33.5 53 33.8 48.5C34 46.5 34.4 44.8 35 44Z"
        fill="#F5E3C8"
        stroke="#4A3525"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 50.5C43.5 50.2 46.5 51.2 48 53"
        stroke="#B89772"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Mỏ nhỏ màu vàng nắng */}
      <path
        d="M22.5 34.5L15.5 37.5L22.5 40.5Z"
        fill="#F2B705"
        stroke="#4A3525"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Yếm cổ nhỏ xinh màu cam đất */}
      <path
        d="M22.5 40.5C20.5 42.5 21.5 45.8 24 45.5C25.8 45.3 26.2 43 25 41"
        fill="#C85A32"
        stroke="#4A3525"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Mắt tròn hiền dịu có ánh sáng */}
      <circle cx="30.5" cy="33.5" r="2.6" fill="#2B2118" />
      <circle cx="29.7" cy="32.6" r="0.9" fill="#FFFFFF" />

      {/* Má hồng ấm áp */}
      <ellipse cx="33.5" cy="38.5" rx="3.2" ry="2" fill="#F29E74" fillOpacity="0.6" />
    </svg>
  );
}
