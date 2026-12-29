import { useCallback, useState } from "react";
import { Compass, UserRound, Briefcase, Tv, Layers, MonitorSmartphone, ShieldCheck, Expand } from "lucide-react";
import { WHY, CERTIFICATES } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";
import { Lightbox } from "./Lightbox";

const ICONS = [Compass, UserRound, Briefcase, Tv, Layers, MonitorSmartphone, ShieldCheck];

const Certificate = ({ c, i, onOpen }) => (
  <Reveal delay={i * 0.12} className={c.span}>
    <button
      type="button"
      onClick={() => onOpen(i)}
      data-testid={`certificate-${c.id}`}
      aria-label={`View ${c.title} certificate`}
      className="group block w-full text-left"
    >
      <div className={`relative ${c.ratio} overflow-hidden rounded-[6px] bg-[#F8F6F2] p-2 shadow-[0_30px_60px_-30px_rgba(23,48,46,0.45)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:-rotate-1 sm:p-3`}>
        <img src={c.src} alt={c.alt} loading="lazy" className="h-full w-full object-contain" />
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <Expand className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>
      <p className="mt-4 font-serif text-xl text-forest sm:text-2xl">{c.title}</p>
      <p className="mt-1 font-sans text-xs leading-relaxed text-muted-ink sm:text-sm">{c.detail}</p>
    </button>
  </Reveal>
);

export const WhyChoose = () => {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  return (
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
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal">Reiki &amp; NLP certificates</p>
        <div className="mt-6 grid grid-cols-5 items-end gap-4 sm:gap-6">
          {CERTIFICATES.map((c, i) => (
            <Certificate key={c.id} c={c} i={i} onOpen={setOpen} />
          ))}
        </div>
      </div>
    </div>
    <Lightbox images={CERTIFICATES} index={open} onIndex={setOpen} onClose={close} label="Certificates" />
  </section>
  );
};
