export const LogoMark = ({ className = "h-10 w-10", ring = "#264A42", letter = "#172924", fill = "none" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="28" fill={fill} stroke={ring} strokeWidth="4" />
    <text
      x="32"
      y="42.5"
      textAnchor="middle"
      fontFamily="'Cormorant Garamond', 'Times New Roman', serif"
      fontSize="30"
      fontWeight="500"
      fill={letter}
    >
      H
    </text>
  </svg>
);

export const Wordmark = ({ tone = "light" }) => (
  <span className="flex flex-col leading-none">
    <span
      className={`font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.28em] ${
        tone === "dark" ? "text-ivory" : "text-forest"
      }`}
    >
      HEALING THERAPIES
    </span>
    <span
      className={`mt-1.5 font-sans text-[10px] font-medium tracking-[0.42em] ${
        tone === "dark" ? "text-sage" : "text-teal"
      }`}
    >
      NLP · REIKI
    </span>
  </span>
);

export const WhatsAppIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.43 9.46-9.43 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.35 11.35 0 0 0 5.37 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.34-8.04" />
  </svg>
);
