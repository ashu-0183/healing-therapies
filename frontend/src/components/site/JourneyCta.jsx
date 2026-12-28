import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { JOURNEY } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Brand";
import { MaskTitle, Reveal } from "./motion";

export const JourneyCta = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  return (
    <section ref={ref} data-testid="journey-cta-section" className="relative overflow-hidden bg-forest py-24 text-ivory lg:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <MaskTitle lines={JOURNEY.title} className="font-serif text-[3rem] font-light leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[6.5rem]" lineClassName="[&:last-child]:italic" />
          <Reveal delay={0.15}>
            <p className="mt-8 font-serif text-2xl italic text-sage sm:text-3xl">{JOURNEY.lead}</p>
            <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-ivory/80">{JOURNEY.text}</p>
            <p className="mt-5 font-sans text-[15px] font-semibold text-ivory">{JOURNEY.ask}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                data-testid="journey-book-appointment-button"
                onClick={() => scrollToId("booking")}
                className="group flex items-center justify-between gap-4 rounded-full bg-ivory py-3 pl-7 pr-3 font-sans text-[13px] font-semibold tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-sage"
              >
                BOOK AN APPOINTMENT
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:-rotate-45">
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
              <a
                data-testid="journey-whatsapp-button"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-full border border-ivory/30 px-7 py-[1.15rem] font-sans text-[13px] font-semibold tracking-[0.16em] transition-[background-color,border-color] duration-300 hover:border-ivory hover:bg-ivory/10"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" /> WHATSAPP US
              </a>
            </div>
          </Reveal>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
          <motion.svg style={{ rotate: rot }} viewBox="0 0 200 200" className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]" aria-hidden="true">
            <circle cx="100" cy="100" r="96" fill="none" stroke="#CFD8D5" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="1 7" />
          </motion.svg>
          <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-teal">
            <motion.img src={JOURNEY.image} alt="Moss-covered stone lantern in soft light" style={{ y, scale: 1.3 }} className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};
