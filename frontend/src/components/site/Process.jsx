import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STEPS } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";

export const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" data-testid="process-section" className="relative overflow-hidden bg-forest py-24 text-ivory lg:py-36">
      <svg className="pointer-events-none absolute -bottom-64 -left-48 h-[720px] w-[720px] opacity-60" viewBox="0 0 720 720" aria-hidden="true">
        <circle cx="360" cy="360" r="320" fill="none" stroke="#2F6A5F" strokeWidth="26" strokeOpacity="0.35" />
      </svg>
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="04" label="Process" tone="dark" />
            <MaskTitle lines={["How Does", "It Work?"]} className="mt-6 font-serif text-[2.6rem] font-light leading-[1.02] tracking-[-0.015em] sm:text-6xl lg:text-7xl" />
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="font-sans text-[15px] leading-relaxed text-ivory/80">
              Four simple steps — from a first conversation to your continued growth. Sessions are available online and in person.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 lg:mt-24">
          <div className="absolute left-[23px] top-2 h-[calc(100%-1rem)] w-px bg-ivory/15 lg:hidden" />
          <motion.div style={{ scaleY: grow }} className="absolute left-[23px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-sage lg:hidden" />
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-ivory/15 lg:block" />
          <motion.div style={{ scaleX: grow }} className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-sage lg:block" />
          <ol className="relative grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-10">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} data-testid={`process-step-${i + 1}`} className="relative pl-16 lg:pl-0">
                <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#2F6A5F] bg-forest font-serif text-xl lg:relative">
                  {i + 1}
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage lg:mt-8">Step {i + 1}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight">{s.title}</h3>
                <p className="mt-4 max-w-xs font-sans text-[15px] leading-relaxed text-ivory/80">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
