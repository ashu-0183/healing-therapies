import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ABOUT } from "@/content/site";
import { EASE } from "./motion";

const SLIDES = ABOUT.slides;
const DURATION = 5500;
const pad = (n) => String(n).padStart(2, "0");

const Arrow = ({ onClick, label, children, testid }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    data-testid={testid}
    className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors duration-300 hover:bg-forest hover:text-ivory"
  >
    {children}
  </button>
);

export const AboutSlider = () => {
  const [i, setI] = useState(0);
  const n = SLIDES.length;
  const go = (d) => setI((p) => (p + d + n) % n);

  useEffect(() => {
    const t = setTimeout(() => setI((p) => (p + 1) % n), DURATION);
    return () => clearTimeout(t);
  }, [i, n]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
      className="mt-14 lg:mt-20"
      data-testid="about-namrata-slider"
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
        className="relative aspect-[4/3] cursor-grab overflow-hidden rounded-[28px] bg-ivory active:cursor-grabbing sm:aspect-[16/9] lg:aspect-auto lg:h-[620px]"
      >
        {SLIDES.map((s, k) => (
          <motion.img
            key={s.src}
            src={s.src}
            alt={s.alt}
            draggable={false}
            aria-hidden={k !== i}
            data-testid={`about-slide-${k + 1}`}
            style={{ objectPosition: s.pos }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            initial={false}
            animate={{ opacity: k === i ? 1 : 0, scale: k === i ? 1.04 : 1.1 }}
            transition={{ opacity: { duration: 1.1, ease: EASE }, scale: { duration: DURATION / 1000 + 1.5, ease: "linear" } }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-forest backdrop-blur sm:left-8 sm:top-8">
          Meet Namrata
        </span>
      </motion.div>

      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative h-[2.7em] overflow-hidden font-serif text-xl leading-snug text-forest sm:h-[1.5em] sm:flex-1 sm:text-3xl" aria-live="polite">
          {SLIDES.map((s, k) => (
            <motion.p
              key={s.caption}
              className="absolute inset-x-0 top-0"
              initial={false}
              animate={{ y: k === i ? "0%" : "110%", opacity: k === i ? 1 : 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {s.caption}
            </motion.p>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-teal" data-testid="about-slider-counter">
            {pad(i + 1)} / {pad(n)}
          </span>
          <div className="flex gap-1.5">
            {SLIDES.map((s, k) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show photo ${k + 1}`}
                data-testid={`about-slider-dot-${k + 1}`}
                className="relative h-1 w-10 overflow-hidden rounded-full bg-forest/15"
              >
                <motion.span
                  key={`${k}-${i}`}
                  className="absolute inset-y-0 left-0 bg-forest"
                  initial={{ width: k < i ? "100%" : "0%" }}
                  animate={{ width: k <= i ? "100%" : "0%" }}
                  transition={{ duration: k === i ? DURATION / 1000 : 0, ease: "linear" }}
                />
              </button>
            ))}
          </div>
          <Arrow onClick={() => go(-1)} label="Previous photo" testid="about-slider-prev">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          </Arrow>
          <Arrow onClick={() => go(1)} label="Next photo" testid="about-slider-next">
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Arrow>
        </div>
      </div>
    </motion.div>
  );
};
