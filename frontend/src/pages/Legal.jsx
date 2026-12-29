import { LEGAL } from "@/content/legal";
import { useMeta } from "@/lib/meta";
import { scrollToId } from "@/lib/scroll";
import { slugify } from "@/components/site/ArticleBody";
import { MaskTitle, Reveal } from "@/components/site/motion";

const Section = ({ s, n }) => (
  <section id={slugify(s.h)} className="scroll-mt-28 border-t border-forest/15 pt-8 [&:not(:first-child)]:mt-14" data-testid={`legal-section-${n}`}>
    <h2 className="font-serif text-2xl leading-tight text-forest sm:text-3xl">
      <span className="mb-2 block font-mono text-xs tracking-[0.2em] text-teal">{String(n).padStart(2, "0")}</span>
      {s.h}
    </h2>
    {s.p?.map((t) => (
      <p key={t} className="mt-4 font-sans text-base leading-[1.8] text-ink">{t}</p>
    ))}
    {s.list && (
      <ul className="mt-4 space-y-2.5">
        {s.list.map((t) => (
          <li key={t} className="flex gap-4 font-sans text-base leading-[1.7] text-ink">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default function Legal({ doc }) {
  const d = LEGAL[doc];
  useMeta(`${d.title} — Healing Therapies`, d.intro);
  return (
    <main data-testid={`legal-page-${doc}`} className="bg-ivory">
      <header className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal">Healing Therapies · Legal</p>
        <MaskTitle as="h1" lines={[d.title]} className="mt-6 font-serif text-[2.6rem] font-light leading-[1.02] tracking-[-0.02em] text-forest sm:text-6xl lg:text-7xl" />
        <Reveal delay={0.1}>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-muted-ink">Last updated: {d.updated}</p>
          <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink sm:text-lg">{d.intro}</p>
        </Reveal>
      </header>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
        <nav className="hidden lg:col-span-3 lg:block" aria-label="Sections">
          <ol className="space-y-1 border-l border-forest/15 lg:sticky lg:top-28">
            {d.sections.map((s, k) => (
              <li key={s.h}>
                <button type="button" onClick={() => scrollToId(slugify(s.h))} className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-left font-sans text-sm text-ink transition-colors hover:border-teal hover:text-forest">
                  <span className="font-mono text-xs text-teal">{String(k + 1).padStart(2, "0")}</span>
                  {s.h}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <article className="min-w-0 lg:col-span-8 lg:col-start-5">
          {d.sections.map((s, k) => (
            <Section key={s.h} s={s} n={k + 1} />
          ))}
        </article>
      </div>
    </main>
  );
}
