import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { HERO } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Brand";
import { EASE } from "./motion";

const line = {
  hidden: { y: "115%", rotate: 2 },
  show: (i) => ({ y: "0%", rotate: 0, transition: { duration: 1.3, ease: EASE, delay: 0.15 + i * 0.14 } }),
};
const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (d) => ({ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: d } }),
};

const RotatingBadge = () => (
  <div className="absolute left-3 bottom-10 z-20 h-28 w-28 sm:-left-10 sm:h-36 sm:w-36" data-testid="hero-rotating-badge">
    <div className="absolute inset-0 rounded-full bg-forest shadow-[0_20px_50px_-20px_rgba(23,48,46,0.6)] ring-[5px] ring-inset ring-teal" />
    <svg viewBox="0 0 200 200" className="absolute inset-0 animate-[spin_26s_linear_infinite]">
      <defs>
        <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
      </defs>
      <text fill="#CFD8D5" fontSize="13" fontFamily="'JetBrains Mono', monospace" textLength="470" lengthAdjust="spacing">
        <textPath href="#badge-circle" textLength="470" lengthAdjust="spacing">YEARS OF EXPERIENCE · NLP · REIKI · </textPath>
      </text>
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="font-serif text-4xl text-ivory sm:text-5xl">18</span>
    </div>
  </div>
);

const HeroVisual = ({ ready }) => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[460px] [perspective:1200px] lg:max-w-none">
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)" }}
        animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)" } : {}}
        transition={{ duration: 1.5, ease: EASE, delay: 0.25 }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-stone"
        data-testid="hero-image-frame"
      >
        <motion.img
          src={HERO.image}
          alt="A calm moment of reflection by the sea"
          style={{ y: imgY, scale: 1.18 }}
          className="h-full w-full object-cover object-[70%_center]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(242,239,234,0.0),rgba(23,48,46,0.38))]" />
        <div className="absolute inset-x-6 bottom-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-ivory" style={{ transform: "translateZ(40px)" }}>
          <span>In-Person</span>
          <span className="h-px flex-1 mx-3 bg-ivory/50" />
          <span>Online</span>
        </div>
      </motion.div>
      <motion.div variants={fade} custom={1.1} initial="hidden" animate={ready ? "show" : "hidden"}>
        <RotatingBadge />
      </motion.div>
    </div>
  );
};

export const Hero = ({ ready }) => {
  const state = ready ? "show" : "hidden";
  return (
    <section id="top" data-testid="hero-section" className="relative overflow-hidden bg-ivory pt-28 lg:pt-32">
      <svg className="pointer-events-none absolute -right-40 -top-24 h-[900px] w-[900px] animate-[spin_120s_linear_infinite] opacity-[0.5]" viewBox="0 0 900 900" aria-hidden="true">
        {[430, 360, 290, 220].map((r) => (
          <circle key={r} cx="450" cy="450" r={r} fill="none" stroke="#1F4E4A" strokeOpacity="0.14" strokeWidth="1" strokeDasharray={r === 360 ? "2 10" : "0"} />
        ))}
      </svg>
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-20">
        <div className="lg:col-span-7 lg:pt-10">
          <motion.p variants={fade} custom={0.05} initial="hidden" animate={state} className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.16em] text-teal sm:text-sm sm:tracking-[0.22em]">
            <span className="h-2 w-2 rounded-full bg-teal" /> {HERO.eyebrow}
          </motion.p>
          <h1 data-testid="hero-heading" className="mt-7 font-serif text-[2.7rem] font-light leading-[0.98] tracking-[-0.02em] text-forest sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
            {HERO.lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.06em]">
                <motion.span className="block origin-left" variants={line} custom={i} initial="hidden" animate={state}>
                  {l.pre} <em className="font-normal italic text-teal">{l.em}</em>
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={fade} custom={0.7} initial="hidden" animate={state} data-testid="hero-subline" className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-forest sm:text-[13px]">
            {HERO.subline.map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                {s}
                {i < HERO.subline.length - 1 && <span className="text-teal/60">|</span>}
              </span>
            ))}
          </motion.p>
          <motion.div variants={fade} custom={0.85} initial="hidden" animate={state} className="mt-6 max-w-xl space-y-3 font-sans text-[15px] leading-relaxed text-ink sm:text-base">
            {HERO.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </motion.div>
          <motion.div variants={fade} custom={1} initial="hidden" animate={state} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              data-testid="hero-book-session-button"
              onClick={() => scrollToId("booking")}
              className="group flex items-center justify-between gap-4 rounded-full bg-forest py-3 pl-7 pr-3 font-sans text-[13px] font-semibold tracking-[0.16em] text-ivory transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-teal"
            >
              BOOK YOUR SESSION
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-forest transition-transform duration-500 group-hover:-rotate-45">
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </button>
            <a
              data-testid="hero-whatsapp-button"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 rounded-full border border-forest/25 px-7 py-[1.15rem] font-sans text-[13px] font-semibold tracking-[0.16em] text-forest transition-[background-color,color,border-color] duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] transition-transform duration-500 group-hover:scale-110" />
              CONNECT ON WHATSAPP
            </a>
          </motion.div>
        </div>
        <div className="lg:col-span-5 lg:pl-6">
          <HeroVisual ready={ready} />
        </div>
      </div>
      <motion.div variants={fade} custom={1.2} initial="hidden" animate={state} className="relative border-y border-forest/10 bg-ivory/60" data-testid="hero-trust-strip">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-forest/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          {HERO.trust.map((t, i) => (
            <div key={t} className="flex items-center gap-4 py-4 sm:justify-center sm:py-6">
              <span className="font-mono text-xs text-teal">0{i + 1}</span>
              <span className="font-serif text-xl text-forest lg:text-2xl">{t}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
