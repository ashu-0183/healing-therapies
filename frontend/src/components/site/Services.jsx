import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";

const TONES = {
  forest: { card: "bg-forest text-ivory", body: "text-ivory/85", accent: "text-sage", rule: "border-ivory/15", btn: "bg-ivory text-forest hover:bg-sage" },
  stone: { card: "bg-stone text-forest", body: "text-ink", accent: "text-teal", rule: "border-forest/15", btn: "bg-forest text-ivory hover:bg-teal" },
  ivory: { card: "bg-[#F8F6F2] text-forest border border-forest/10", body: "text-ink", accent: "text-teal", rule: "border-forest/15", btn: "bg-forest text-ivory hover:bg-teal" },
  teal: { card: "bg-teal text-ivory", body: "text-ivory/85", accent: "text-sage", rule: "border-ivory/15", btn: "bg-ivory text-forest hover:bg-sage" },
};
const FRAMES = { arch: "rounded-t-full rounded-b-[24px]", circle: "rounded-full aspect-square", pill: "rounded-[999px]" };

const Media = ({ s }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${s.frame === "circle" ? "aspect-square" : "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"} ${FRAMES[s.frame]}`}>
      <motion.img src={s.image} alt={s.title} style={{ y, scale: 1.25 }} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
    </div>
  );
};

const useStickyTop = (ref, base) => {
  const [top, setTop] = useState(base);
  useEffect(() => {
    const calc = () => setTop(Math.min(base, window.innerHeight - (ref.current?.offsetHeight ?? 0) - 16));
    calc();
    const ro = new ResizeObserver(calc);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("resize", calc);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", calc);
    };
  }, [ref, base]);
  return top;
};

const Card = ({ s, i, onBook }) => {
  const t = TONES[s.tone];
  const ref = useRef(null);
  const top = useStickyTop(ref, 96 + i * 22);
  return (
    <article
      ref={ref}
      data-testid={`service-card-${s.id}`}
      className={`relative rounded-[32px] p-6 sm:p-10 lg:sticky lg:top-[var(--stick-top)] lg:p-12 ${t.card} shadow-[0_-20px_60px_-30px_rgba(23,48,46,0.35)]`}
      style={{ "--stick-top": `${top}px` }}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex items-center lg:col-span-5">
          <Media s={s} />
        </div>
        <div className="lg:col-span-7">
          <div className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] ${t.accent}`}>
            <span>Therapy {s.no}</span>
            <span>/ 04</span>
          </div>
          <h3 className="mt-5 font-serif text-[2.1rem] font-light leading-[1.02] tracking-[-0.01em] sm:text-5xl">{s.title}</h3>
          {s.subtitle && <p className={`mt-3 font-serif text-xl italic sm:text-2xl ${t.accent}`}>{s.subtitle}</p>}
          <div className={`mt-6 space-y-3 font-sans text-[15px] leading-relaxed ${t.body}`}>
            {s.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className={`mt-7 font-mono text-[11px] uppercase tracking-[0.2em] ${t.accent}`}>{s.focusLabel}</p>
          <ul className={`mt-3 grid grid-cols-1 border-t sm:grid-cols-2 sm:gap-x-8 ${t.rule}`}>
            {s.focus.map((f) => (
              <li key={f} className={`flex items-center gap-3 border-b py-2.5 font-sans text-sm ${t.rule}`}>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {s.closing && <p className="font-serif text-lg italic">{s.closing}</p>}
            {s.cta ? (
              <button
                data-testid={`service-cta-${s.id}`}
                onClick={() => onBook(s.sessionType)}
                className={`group flex shrink-0 items-center justify-between gap-3 rounded-full py-2.5 pl-6 pr-2.5 font-sans text-[12px] font-semibold tracking-[0.14em] transition-colors duration-300 ${t.btn}`}
              >
                {s.cta}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-current/10 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
            ) : (
              <button
                data-testid={`service-enquire-${s.id}`}
                onClick={() => onBook(s.sessionType)}
                className="group flex items-center gap-2 font-sans text-[13px] font-semibold tracking-[0.1em] underline decoration-current/30 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-current"
              >
                Ask about this session
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const Services = ({ onBook }) => (
  <section id="therapies" data-testid="services-section" className="bg-ivory py-24 lg:py-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow index="03" label="Therapies" />
          <MaskTitle lines={["Our Signature", "Therapies"]} className="mt-6 font-serif text-[2.4rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-5xl lg:text-7xl" lineClassName="[&:last-child]:italic" />
        </div>
        <Reveal className="lg:col-span-5" delay={0.15}>
          <p className="font-sans text-[15px] leading-relaxed text-ink">
            Through NLP Healing, Reiki healing and personalised wellness sessions, Namrata helps individuals explore meaningful personal change and reconnect with their inner potential.
          </p>
        </Reveal>
      </div>
      <div className="relative mt-14 flex flex-col gap-6 lg:mt-20 lg:gap-10">
        {SERVICES.map((s, i) => (
          <Card key={s.id} s={s} i={i} onBook={onBook} />
        ))}
      </div>
    </div>
  </section>
);
