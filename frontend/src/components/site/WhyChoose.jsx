import { Compass, UserRound, Briefcase, Tv, Layers, MonitorSmartphone, ShieldCheck, Upload } from "lucide-react";
import { WHY, CERTIFICATES } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";
import { LogoMark } from "./Brand";

const ICONS = [Compass, UserRound, Briefcase, Tv, Layers, MonitorSmartphone, ShieldCheck];

const Certificate = ({ c, i }) => (
  <Reveal delay={i * 0.12} data-testid={`certificate-slot-${c.id}`} className={`group ${i ? "sm:mt-12" : ""}`}>
    <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-[#FFFDF9] p-3 shadow-[0_30px_60px_-30px_rgba(23,41,36,0.45)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:-rotate-1">
      {c.image ? (
        <img src={c.image} alt={c.title} className="h-full w-full object-contain" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center border border-dashed border-teal/40 p-5 text-center outline outline-1 outline-offset-[-10px] outline-forest/10">
          <LogoMark className="h-14 w-14 opacity-80" />
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-teal">Certificate slot</p>
          <p className="mt-3 font-serif text-2xl leading-tight text-forest">{c.title}</p>
          <p className="mt-4 flex items-center gap-2 font-sans text-xs text-muted-ink">
            <Upload className="h-3.5 w-3.5" strokeWidth={1.5} /> [PLACEHOLDER — upload when ready]
          </p>
        </div>
      )}
    </div>
  </Reveal>
);

export const WhyChoose = () => (
  <section id="why" data-testid="credentials-section" className="bg-ivory py-24 lg:py-36">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
      <div className="lg:col-span-7">
        <Eyebrow index="05" label="Trust & credentials" />
        <MaskTitle lines={["Why Choose", "Healing Therapies?"]} className="mt-6 font-serif text-[2.4rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl" />
        <ul className="mt-12 border-t border-forest/15">
          {WHY.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={w} delay={i * 0.05} className="group flex items-center gap-5 border-b border-forest/15 py-5" data-testid={`why-point-${i + 1}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-stone text-teal transition-[background-color,color] duration-300 group-hover:bg-forest group-hover:text-ivory">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </span>
                <span className="font-sans text-[15px] leading-relaxed text-forest sm:text-base">{w}</span>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <div className="lg:col-span-5 lg:pt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal">Reiki &amp; NLP certificates</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
          {CERTIFICATES.map((c, i) => (
            <Certificate key={c.id} c={c} i={i} />
          ))}
        </div>
      </div>
    </div>
  </section>
);
