import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Expand, ArrowUpRight } from "lucide-react";
import { GALLERY } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal, EASE } from "./motion";
import { Lightbox } from "./Lightbox";

const SPANS = ["col-span-2 row-span-2", "", "", "", "", "", "col-span-2", ""];
const SHOWN = SPANS.length;

const Tile = ({ g, k, onOpen }) => (
  <motion.button
    type="button"
    onClick={() => onOpen(k)}
    data-testid={`gallery-tile-${k + 1}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, ease: EASE, delay: (k % 4) * 0.08 }}
    className={`group relative overflow-hidden rounded-[20px] bg-ivory ${SPANS[k]}`}
  >
    <img src={g.src} alt={g.alt} loading="lazy" style={{ objectPosition: g.pos }} className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.06]" />
    <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/25" />
    {k === SHOWN - 1 ? (
      <span className="absolute inset-0 flex flex-col items-center justify-center bg-forest/70 text-ivory">
        <span className="font-serif text-4xl sm:text-5xl">+{GALLERY.length - SHOWN}</span>
        <span className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-sage">More photos</span>
      </span>
    ) : (
      <span className="absolute right-3 top-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-ivory/90 text-forest opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-100 group-hover:opacity-100">
        <Expand className="h-4 w-4" strokeWidth={1.5} />
      </span>
    )}
  </motion.button>
);

export const Gallery = () => {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section id="gallery" data-testid="gallery-section" className="bg-stone py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="06" label="Gallery" />
            <MaskTitle lines={["Moments From", "the Work"]} className="mt-6 font-serif text-[2.4rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-5xl lg:text-6xl" lineClassName="[&:last-child]:italic" />
          </div>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="font-sans text-[15px] leading-relaxed text-ink">Workshops, talks and community sessions led by Namrata.</p>
            <button
              type="button"
              onClick={() => setOpen(0)}
              data-testid="gallery-view-all-button"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-forest/25 py-2.5 pl-6 pr-2.5 font-sans text-[13px] font-semibold tracking-[0.14em] text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              VIEW ALL {GALLERY.length} PHOTOS
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:rotate-45 group-hover:bg-ivory group-hover:text-forest">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </button>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
          {GALLERY.slice(0, SHOWN).map((g, k) => (
            <Tile key={g.src} g={g} k={k} onOpen={setOpen} />
          ))}
        </div>
      </div>
      <Lightbox images={GALLERY} index={open} onIndex={setOpen} onClose={close} label="Gallery" />
    </section>
  );
};
