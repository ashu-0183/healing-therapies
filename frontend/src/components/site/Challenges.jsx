import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { CHALLENGES } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { Eyebrow, MaskTitle, Reveal, EASE } from "./motion";

const Row = ({ text, i, active, onToggle }) => (
  <motion.button
    data-testid={`challenge-item-${i + 1}`}
    aria-pressed={active}
    onClick={onToggle}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
    className="group relative flex w-full items-center gap-5 overflow-hidden border-b border-forest/15 py-5 text-left sm:gap-8 sm:py-6"
  >
    <span className={`absolute inset-0 origin-left bg-stone transition-transform duration-700 ease-out-expo ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
    <span className="relative w-8 shrink-0 pl-1 font-mono text-xs text-teal">0{i + 1}</span>
    <span className="relative flex-1 font-serif text-xl leading-snug text-forest transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl lg:text-[2rem]">
      {text}
    </span>
    <span
      className={`relative mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300 ${
        active ? "border-teal bg-teal text-ivory" : "border-forest/30 text-transparent group-hover:border-teal"
      }`}
    >
      <Check className="h-4 w-4" strokeWidth={2} />
    </span>
  </motion.button>
);

export const Challenges = ({ selected, onToggle }) => (
  <section id="challenges" data-testid="challenges-section" className="relative bg-ivory py-24 lg:py-36">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Eyebrow index="01" label="A gentle check-in" />
          <MaskTitle lines={CHALLENGES.title} className="mt-6 font-serif text-[2.4rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md font-sans text-base text-ink sm:text-lg">{CHALLENGES.question}</p>
            <p className="mt-3 max-w-md font-sans text-sm text-muted-ink">Tap the ones that feel familiar — they'll be added to your booking message, privately, in WhatsApp.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span data-testid="challenges-selected-count" className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
                {selected.length} of 7 noted
              </span>
              {selected.length > 0 && (
                <button
                  data-testid="challenges-continue-button"
                  onClick={() => scrollToId("booking")}
                  className="group flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.14em] text-ivory transition-colors hover:bg-teal"
                >
                  ADD TO MY BOOKING
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="lg:col-span-7">
        <div className="border-t border-forest/15">
          {CHALLENGES.items.map((c, i) => (
            <Row key={c} text={c} i={i} active={selected.includes(c)} onToggle={() => onToggle(c)} />
          ))}
        </div>
        <Reveal className="mt-12 grid gap-6 sm:grid-cols-2">
          {CHALLENGES.closing.map((p, i) => (
            <p key={p} className={`font-sans text-[15px] leading-relaxed ${i ? "text-ink" : "font-serif text-2xl italic leading-snug text-forest"}`}>
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);
