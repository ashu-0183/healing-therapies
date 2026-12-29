import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ABOUT } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";
import { AboutSlider } from "./AboutSlider";

const Stat = ({ value, label, sub, className = "", testid }) => (
  <Reveal data-testid={testid} className={`flex h-full flex-col justify-between rounded-[28px] p-7 sm:p-8 ${className}`}>
    <span className="font-mono text-xs uppercase tracking-[0.22em] opacity-80">{label}</span>
    <div className="mt-10">
      <p className="font-serif text-6xl font-light leading-none sm:text-7xl">{value}</p>
      <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed opacity-90">{sub}</p>
    </div>
  </Reveal>
);

const QuoteCell = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <div ref={ref} data-testid="about-quote" className="relative h-full min-h-[320px] overflow-hidden rounded-[28px] bg-stone lg:col-span-7">
      <motion.img src={ABOUT.quoteImage} alt="" aria-hidden="true" style={{ y, scale: 1.3 }} className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-ivory/30" />
      <Reveal className="relative flex h-full flex-col justify-end p-8 sm:p-12">
        <span className="font-serif text-8xl leading-[0.5] text-teal">“</span>
        <blockquote className="mt-4 max-w-xl font-serif text-3xl italic leading-[1.15] text-forest sm:text-4xl lg:text-[2.75rem]">
          {ABOUT.quote}
        </blockquote>
      </Reveal>
    </div>
  );
};

export const About = () => (
  <section id="about" data-testid="about-namrata-section" className="bg-stone py-24 lg:py-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Eyebrow index="02" label="About" />
          <MaskTitle lines={ABOUT.title} className="mt-6 font-serif text-[2.4rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl" />
        </div>
        <Reveal className="lg:col-span-4" delay={0.15}>
          <p className="font-sans text-[15px] leading-relaxed text-ink">{ABOUT.paras[0]}</p>
        </Reveal>
      </div>

      <AboutSlider />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal data-testid="about-journey-card" className="rounded-[28px] bg-ivory p-7 sm:p-10 lg:col-span-7 lg:row-span-2">
          <p className="font-serif text-2xl leading-snug text-forest sm:text-[1.7rem]">{ABOUT.paras[1]}</p>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.22em] text-teal">{ABOUT.journeyLabel}</p>
          <ul className="mt-5 divide-y divide-forest/10 border-y border-forest/10">
            {ABOUT.journey.map((j, i) => (
              <li key={j} className="flex gap-5 py-4 font-sans text-[15px] leading-relaxed text-ink">
                <span className="mt-1 font-mono text-xs text-teal">0{i + 1}</span>
                <span>{j}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="lg:col-span-5">
          <Stat testid="stat-experience" value="18" label="Years of experience" sub="Behavioural training, emotional wellness and personal development." className="bg-forest text-ivory" />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <Stat testid="stat-trained" value="2,000+" label="Trained" sub="Financial advisors and managers." className="bg-ivory text-forest [&_p:first-child]:text-5xl sm:[&_p:first-child]:text-6xl" />
          <Stat testid="stat-tv" value="50+" label="On television" sub="TV programmes · Panel Psychologist with NDTV." className="bg-ivory text-forest [&_p:first-child]:text-5xl sm:[&_p:first-child]:text-6xl" />
        </div>
        <QuoteCell />
        <div className="lg:col-span-5">
          <Stat testid="stat-impact" value="1,500+" label="Social impact" sub="Young girls benefited through mindfulness, confidence-building and emotional empowerment initiatives." className="bg-teal text-ivory" />
        </div>
      </div>
    </div>
  </section>
);
