import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { STORIES, BLOG_POSTS } from "@/content/site";
import { Eyebrow, MaskTitle, Reveal, EASE } from "./motion";

const pad = (n) => String(n).padStart(2, "0");
const DURATION = 9000;

export const BlogCard = ({ b, i }) => (
  <Reveal delay={i * 0.1} className="group">
    <Link to={`/blog/${b.slug}`} data-testid={`blog-card-${b.slug}`} className="block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ivory">
        <img src={b.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-forest backdrop-blur">
          {b.tag}
        </span>
        <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
        </span>
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-teal">{b.readMinutes} min read · By Namrata</p>
      <h4 className="mt-3 font-serif text-2xl leading-snug text-forest transition-colors duration-300 group-hover:text-teal">{b.title}</h4>
      <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-ink">{b.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-2 font-sans text-[13px] font-semibold tracking-[0.14em] text-forest">
        READ ARTICLE <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} />
      </span>
    </Link>
  </Reveal>
);

const RoundBtn = ({ onClick, label, testid, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    data-testid={testid}
    className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition-colors duration-300 hover:bg-ivory hover:text-forest"
  >
    {children}
  </button>
);

const Testimonials = () => {
  const items = STORIES.items;
  const n = items.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d) => setI((p) => (p + d + n) % n);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setI((p) => (p + 1) % n), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <div
      data-testid="testimonials-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-[28px] bg-forest p-7 text-ivory sm:p-12"
    >
      <svg className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#1F4E4A" strokeWidth="14" />
      </svg>
      <Quote className="relative h-10 w-10 text-sage" strokeWidth={1.25} />
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
        className="relative mt-6 grid cursor-grab active:cursor-grabbing"
      >
        {items.map((s, k) => (
          <motion.figure
            key={s.name}
            data-testid={`testimonial-${k + 1}`}
            aria-hidden={k !== i}
            className="[grid-area:1/1]"
            style={{ pointerEvents: k === i ? "auto" : "none" }}
            initial={false}
            animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : 18 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <blockquote className="select-none font-serif text-lg leading-[1.5] sm:text-2xl lg:text-[1.6rem]">“{s.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sage/40 font-serif text-xl text-sage">{s.name[0]}</span>
              <span>
                <span className="block font-sans text-[15px] font-semibold">{s.name}</span>
                <span className="block font-sans text-sm text-sage">{s.detail}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
      <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {items.map((s, k) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Show story ${k + 1}`}
              data-testid={`testimonial-dot-${k + 1}`}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ${k === i ? "w-10 bg-ivory" : "w-4 bg-ivory/30 hover:bg-ivory/60"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-sage" data-testid="testimonial-counter">
            {pad(i + 1)} / {pad(n)}
          </span>
          <RoundBtn onClick={() => go(-1)} label="Previous story" testid="testimonial-prev">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          </RoundBtn>
          <RoundBtn onClick={() => go(1)} label="Next story" testid="testimonial-next">
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </RoundBtn>
        </div>
      </div>
    </div>
  );
};

export const Stories = () => (
  <section id="resources" data-testid="stories-and-resources-section" className="bg-stone py-24 lg:py-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Eyebrow index="07" label="Stories & resources" />
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MaskTitle lines={[STORIES.title]} className="font-serif text-[2.4rem] font-light leading-[1.02] text-forest sm:text-5xl lg:text-6xl" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-sm font-sans text-[15px] leading-relaxed text-ink">{STORIES.note}</p>
            <p className="mt-8 font-serif text-6xl font-light text-teal sm:text-7xl">{pad(STORIES.items.length)}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-teal">Client stories</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={0.15}>
          <Testimonials />
        </Reveal>
      </div>

      <div className="mt-24 flex flex-col gap-4 border-t border-forest/15 pt-12 sm:flex-row sm:items-end sm:justify-between lg:mt-32">
        <MaskTitle lines={["Blogs & Resources"]} as="h3" className="font-serif text-4xl font-light text-forest sm:text-5xl" />
        <p className="max-w-sm font-sans text-sm text-ink">Reading from Healing Therapies on NLP, Reiki and healthier relationships.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {BLOG_POSTS.map((b, i) => (
          <BlogCard key={b.slug} b={b} i={i} />
        ))}
      </div>
    </div>
  </section>
);
