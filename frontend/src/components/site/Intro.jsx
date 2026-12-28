import { useEffect } from "react";
import { motion } from "framer-motion";
import { EASE } from "./motion";

export const Intro = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      data-testid="intro-curtain"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-forest"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 1.1, ease: EASE } }}
    >
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28">
          <motion.circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#1F4E4A"
            strokeWidth="6"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            style={{ originX: "50%", originY: "50%" }}
          />
          <motion.text
            x="60"
            y="79"
            textAnchor="middle"
            fontFamily="'Cormorant Garamond', serif"
            fontSize="56"
            fill="#F2EFEA"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            H
          </motion.text>
        </svg>
        <motion.p
          className="mt-6 font-sans text-[11px] font-semibold tracking-[0.5em] text-ivory/90"
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        >
          HEALING THERAPIES
        </motion.p>
      </div>
    </motion.div>
  );
};
