import { Quote, Clock } from "lucide-react";
import { STORIES, BLOGS } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal } from "./motion";

const BlogCard = ({ b, i }) => (
  <Reveal delay={i * 0.1} data-testid={`blog-card-${b.id}`} className="group">
    <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ivory">
      <img src={b.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
      <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-forest backdrop-blur">
        {b.tag}
      </span>
      <span data-testid={`blog-coming-soon-${b.id}`} className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory">
        <Clock className="h-3 w-3" strokeWidth={1.75} /> Coming soon
      </span>
    </div>
    <p className="mt-5 font-serif text-2xl leading-snug text-forest">{b.title || "[Article title — add from /Blogs]"}</p>
    <p className="mt-2 font-sans text-sm text-muted-ink">[PLACEHOLDER — short summary of the article]</p>
  </Reveal>
);

export const Stories = () => (
  <section id="resources" data-testid="stories-and-resources-section" className="bg-stone py-24 lg:py-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Eyebrow index="06" label="Stories & resources" />
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MaskTitle lines={[STORIES.title]} className="font-serif text-[2.4rem] font-light leading-[1.02] text-forest sm:text-5xl lg:text-6xl" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-sm font-sans text-[15px] leading-relaxed text-ink">{STORIES.note}</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={0.15}>
          <div data-testid="success-stories-placeholder" className="relative overflow-hidden rounded-[28px] bg-forest p-8 text-ivory sm:p-12">
            <Quote className="h-10 w-10 text-sage" strokeWidth={1.25} />
            <p className="mt-6 font-serif text-2xl italic leading-snug sm:text-3xl">
              [PLACEHOLDER — client stories will appear here once they are shared with consent.]
            </p>
            <div className="mt-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              <span className="h-px w-10 bg-sage/50" /> Published only with the client's consent
            </div>
            <svg className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#2F6A5F" strokeWidth="14" strokeOpacity="0.5" />
            </svg>
          </div>
        </Reveal>
      </div>

      <div className="mt-24 flex flex-col gap-4 border-t border-forest/15 pt-12 sm:flex-row sm:items-end sm:justify-between lg:mt-32">
        <MaskTitle lines={["Blogs & Resources"]} as="h3" className="font-serif text-4xl font-light text-forest sm:text-5xl" />
        <p className="max-w-sm font-sans text-sm text-ink">Articles and resources from Healing Therapies — new reading is on its way.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {BLOGS.map((b, i) => (
          <BlogCard key={b.id} b={b} i={i} />
        ))}
      </div>
    </div>
  </section>
);
