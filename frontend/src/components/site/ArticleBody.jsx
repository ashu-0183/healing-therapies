import { Fragment } from "react";

export const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const headingsOf = (blocks) =>
  blocks
    .filter((b) => b.t === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text.replace(/^\d+\.\s*/, "") }));

const isPull = (t) => /[.!]$/.test(t) && !/^(Step \d+|Q\d+\.|[A-E]\.\s)/.test(t);

const Segs = ({ b }) =>
  b.segs
    ? b.segs.map(([t, bold], i) => (bold ? <strong key={i} className="font-semibold text-forest">{t}</strong> : <Fragment key={i}>{t}</Fragment>))
    : b.text;

const H2 = ({ text }) => {
  const m = text.match(/^(\d+)\.\s*(.*)$/);
  return (
    <h2 id={slugify(text)} className="mt-16 scroll-mt-28 border-t border-forest/15 pt-8 font-serif text-3xl leading-tight text-forest sm:text-4xl">
      {m && <span className="mb-3 block font-mono text-xs tracking-[0.2em] text-teal">{m[1].padStart(2, "0")}</span>}
      {m ? m[2] : text}
    </h2>
  );
};

const Table = ({ rows }) => (
  <div className="mt-8 overflow-x-auto rounded-[20px] border border-forest/15">
    <table className="w-full border-collapse text-left font-sans text-[15px]">
      <thead className="bg-forest text-ivory">
        <tr>
          {rows[0].map((h) => (
            <th key={h} className="px-4 py-3 font-serif text-xl font-normal sm:px-6">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.slice(1).map((r, k) => (
          <tr key={k} className={k % 2 ? "bg-stone/70" : "bg-ivory"}>
            {r.map((c, j) => (
              <td key={j} className="px-4 py-3 align-top leading-relaxed text-ink sm:px-6">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const P_CLS = "mt-5 font-sans text-base leading-[1.85] text-ink sm:text-[17px]";
const DROP = " first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-teal";

const Block = ({ b, first }) => {
  if (b.t === "h2") return <H2 text={b.text} />;
  if (b.t === "h3")
    return isPull(b.text) ? (
      <blockquote className="my-12 border-l-2 border-teal pl-6 font-serif text-2xl italic leading-snug text-teal sm:text-3xl">{b.text}</blockquote>
    ) : (
      <h3 className="mt-10 font-sans text-lg font-semibold text-forest">{b.text}</h3>
    );
  if (b.t === "ul")
    return (
      <ul className="mt-6 space-y-3">
        {b.items.map((it, k) => (
          <li key={k} className="flex gap-4 font-sans text-base leading-[1.7] text-ink sm:text-[17px]">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>
              <Segs b={it} />
            </span>
          </li>
        ))}
      </ul>
    );
  if (b.t === "table") return <Table rows={b.rows} />;
  if (b.t === "note")
    return (
      <aside className="mt-14 rounded-[20px] bg-stone p-6 font-sans text-sm leading-relaxed text-ink" data-testid="article-disclaimer">
        <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-teal">Disclaimer</span>
        {b.text}
      </aside>
    );
  return (
    <p className={P_CLS + (first ? DROP : "")}>
      <Segs b={b} />
    </p>
  );
};

export const ArticleBody = ({ blocks }) => {
  const firstP = blocks.findIndex((b) => b.t === "p");
  return (
    <div data-testid="article-body">
      {blocks.map((b, i) => (
        <Block key={i} b={b} first={i === firstP} />
      ))}
    </div>
  );
};
