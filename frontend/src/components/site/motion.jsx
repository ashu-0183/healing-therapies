import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];
const VIEW = { once: true, amount: 0.15 };

export const Reveal = ({ children, className = "", delay = 0, y = 32, ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEW}
    transition={{ duration: 1, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

const lineV = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.1, ease: EASE, delay: i * 0.12 } }),
};

// Observer sits on the unclipped wrapper; each line is masked inside it.
export const MaskTitle = ({ lines, as = "h2", className = "", lineClassName = "" }) => {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={VIEW}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className={`block ${lineClassName}`} variants={lineV} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export const Eyebrow = ({ index, label, tone = "light", className = "" }) => (
  <div
    className={`flex items-center gap-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.24em] ${
      tone === "dark" ? "text-sage" : "text-teal"
    } ${className}`}
  >
    <span>({index})</span>
    <span className={`h-px w-10 ${tone === "dark" ? "bg-sage/50" : "bg-teal/40"}`} />
    <span>{label}</span>
  </div>
);
