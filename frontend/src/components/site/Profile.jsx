import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ImagePlus } from "lucide-react";
import { PROFILE } from "@/content/site";
import { Eyebrow, Reveal, EASE } from "./motion";
import { LogoMark } from "./Brand";

const Portrait = () => {
  const ref = useRef(null);
  const x = useMotionValue(50);
  const y = useMotionValue(40);
  const light = useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(242,239,234,0.55), transparent 60%)`;
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width) * 100);
    y.set(((e.clientY - r.top) / r.height) * 100);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      data-testid="profile-portrait-slot"
      initial={{ clipPath: "inset(12% 12% 12% 12% round 999px 999px 32px 32px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.4, ease: EASE }}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[32px] bg-[#DCE1DD]"
    >
      {PROFILE.portrait ? (
        <img src={PROFILE.portrait} alt="Namrata, Trainer, Therapist and Transformational Coach" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-dashed border-teal/50">
            <LogoMark className="h-24 w-24" />
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-teal">Portrait slot</p>
          <p className="mt-3 font-serif text-2xl text-forest">Namrata's professional photo</p>
          <p className="mt-3 flex items-center gap-2 font-sans text-xs text-muted-ink">
            <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.5} /> [PLACEHOLDER — add from "Namrata professional Images for Landing Page"]
          </p>
        </div>
      )}
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: light }} />
    </motion.div>
  );
};

export const Profile = () => (
  <section id="profile" data-testid="profile-section" className="relative overflow-hidden bg-ivory py-24 lg:py-36">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12">
      <div className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
        <Portrait />
      </div>
      <div className="lg:col-span-7">
        <Eyebrow index="07" label="The practitioner" />
        <Reveal>
          <h2 className="mt-6 font-serif text-[4.5rem] font-light leading-[0.9] tracking-[-0.03em] text-forest sm:text-8xl lg:text-[9rem]">
            {PROFILE.name}
          </h2>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-teal">
            {PROFILE.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-4">
                {r}
                {i < PROFILE.roles.length - 1 && <span className="h-1 w-1 rounded-full bg-teal" />}
              </span>
            ))}
          </p>
          <p className="mt-8 max-w-xl font-serif text-2xl italic leading-snug text-forest sm:text-3xl">{PROFILE.bio}</p>
        </Reveal>
        <dl className="mt-12 border-t border-forest/15">
          {PROFILE.facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.04} className="grid grid-cols-1 gap-1 border-b border-forest/15 py-4 sm:grid-cols-[180px_1fr] sm:gap-6" data-testid={`profile-fact-${i + 1}`}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">{f.k}</dt>
              <dd className={`font-sans text-[15px] ${f.placeholder ? "text-muted-ink" : "text-forest"}`}>{f.v || "[PLACEHOLDER]"}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
