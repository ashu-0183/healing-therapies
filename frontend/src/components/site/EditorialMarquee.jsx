import Marquee from "react-fast-marquee";
import { MARQUEE } from "@/content/site";

const Glyph = () => (
  <svg viewBox="0 0 40 40" className="mx-8 h-7 w-7 shrink-0 sm:mx-12 sm:h-9 sm:w-9" aria-hidden="true">
    <circle cx="20" cy="20" r="16" fill="none" stroke="#1F4E4A" strokeWidth="2.5" />
    <circle cx="20" cy="20" r="3" fill="#17302E" />
  </svg>
);

export const EditorialMarquee = () => (
  <section data-testid="editorial-marquee" aria-label="Healing Therapies themes" className="overflow-hidden border-b border-forest/10 bg-stone py-7 sm:py-10">
    <Marquee speed={28} gradient={false} autoFill pauseOnHover>
      {MARQUEE.map((w, i) => (
        <span key={w} className="flex items-center">
          <span
            className={`whitespace-nowrap font-serif text-4xl leading-none sm:text-6xl lg:text-7xl ${
              i % 2 ? "italic text-teal" : "text-forest"
            }`}
          >
            {w}
          </span>
          <Glyph />
        </span>
      ))}
    </Marquee>
  </section>
);
