import { useRef } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowDownRight, ChevronDown } from "lucide-react";
import { BLOG_POSTS } from "@/content/site";
import { useGoTo } from "@/lib/nav";
import { useMeta } from "@/lib/meta";
import { scrollToId } from "@/lib/scroll";
import { waLink } from "@/lib/whatsapp";
import { ArticleBody, headingsOf } from "@/components/site/ArticleBody";
import { BlogCard } from "@/components/site/Stories";
import { MaskTitle, Reveal, EASE } from "@/components/site/motion";
import { WhatsAppIcon } from "@/components/site/Brand";

const Progress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-teal" data-testid="reading-progress" />;
};

const Cover = ({ post }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <div ref={ref} className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-8 lg:mt-16 lg:px-12">
      <motion.div
        initial={{ clipPath: "inset(8% 8% 8% 8% round 32px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
        className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-stone sm:aspect-[21/9]"
      >
        <motion.img src={post.image} alt="" aria-hidden="true" style={{ y, scale: 1.2 }} className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
};

const TocList = ({ items }) => (
  <ol className="mt-4 space-y-1 border-l border-forest/15">
    {items.map((h, k) => (
      <li key={h.id}>
        <button
          type="button"
          onClick={() => scrollToId(h.id)}
          className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-left font-sans text-sm leading-snug text-ink transition-colors hover:border-teal hover:text-forest"
        >
          <span className="font-mono text-xs text-teal">{String(k + 1).padStart(2, "0")}</span>
          {h.text}
        </button>
      </li>
    ))}
  </ol>
);

const Toc = ({ items }) => (
  <>
    <details className="group rounded-[20px] bg-stone p-5 lg:hidden" data-testid="article-toc-mobile">
      <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-teal">
        In this article <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" strokeWidth={1.5} />
      </summary>
      <TocList items={items} />
    </details>
    <nav className="hidden lg:sticky lg:top-28 lg:block" data-testid="article-toc">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">In this article</p>
      <TocList items={items} />
    </nav>
  </>
);

const Cta = ({ post, goTo }) => (
  <section className="bg-forest py-20 text-ivory lg:py-28" data-testid="article-cta">
    <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
      <div>
        <MaskTitle lines={["Ready to take", "the first step?"]} className="font-serif text-[2.6rem] font-light leading-[1] tracking-[-0.02em] sm:text-6xl" lineClassName="[&:last-child]:italic" />
        <p className="mt-6 max-w-lg font-sans text-[15px] leading-relaxed text-ivory/80">Book an in-person or online session with Namrata at Healing Therapies.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          data-testid="article-book-button"
          onClick={() => goTo("booking")}
          className="group flex items-center justify-between gap-4 rounded-full bg-ivory py-3 pl-7 pr-3 font-sans text-[13px] font-semibold tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-sage"
        >
          BOOK YOUR SESSION
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:-rotate-45">
            <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
          </span>
        </button>
        <a
          data-testid="article-whatsapp-button"
          href={waLink(`Hello Healing Therapies, I read "${post.title}" and would like to book a session with Namrata.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 rounded-full border border-ivory/30 px-7 py-[1.15rem] font-sans text-[13px] font-semibold tracking-[0.16em] transition-[background-color,border-color] duration-300 hover:border-ivory hover:bg-ivory/10"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" /> WHATSAPP US
        </a>
      </div>
    </div>
  </section>
);

export default function BlogPost() {
  const { slug } = useParams();
  const goTo = useGoTo();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  useMeta(post ? `${post.title} — Healing Therapies` : null, post?.excerpt);
  if (!post) return <Navigate to="/" replace />;
  const toc = headingsOf(post.blocks);
  const more = BLOG_POSTS.filter((p) => p.slug !== slug);

  return (
    <main data-testid="blog-post-page" className="bg-ivory">
      <Progress />
      <header className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <button
          type="button"
          onClick={() => goTo("resources")}
          data-testid="blog-back-button"
          className="group inline-flex items-center gap-2 font-sans text-[13px] font-semibold tracking-[0.14em] text-forest"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.75} /> ALL ARTICLES
        </button>
        <Reveal className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-teal" y={12}>
          <span className="rounded-full border border-teal/30 px-3 py-1.5">{post.tag}</span>
          <span>{post.readMinutes} min read ·</span>
          <span>By Namrata</span>
        </Reveal>
        <MaskTitle as="h1" lines={[post.title]} className="mt-6 max-w-5xl font-serif text-[2.4rem] font-light leading-[1.05] tracking-[-0.02em] text-forest sm:text-6xl lg:text-7xl" />
      </header>
      <Cover post={post} />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
        <aside className="lg:col-span-3">
          <Toc items={toc} />
        </aside>
        <article className="min-w-0 lg:col-span-8 lg:col-start-5">
          <ArticleBody blocks={post.blocks} />
        </article>
      </div>
      <Cta post={post} goTo={goTo} />
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28" data-testid="more-articles">
        <MaskTitle lines={["Keep reading"]} as="h3" className="font-serif text-4xl font-light text-forest sm:text-5xl" />
        <div className="mt-10 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:gap-6">
          {more.map((b, i) => (
            <BlogCard key={b.slug} b={b} i={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
