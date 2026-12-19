"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type FinderGroup = {
  id: string;
  title: string;
  items: { question: string; answer: string; slug: string; postTitle: string; id: string }[];
};

/** Live filter over every faith-article FAQ. All items render on the server; filtering only hides. */
export default function QuestionFinder({ groups }: { groups: FinderGroup[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string>("all");

  // Strip common endings (and z/s spelling) so "baptism" finds "baptized"
  // and "praying" finds "pray", without "christmas" matching "Christian".
  const stem = (t: string) => {
    const w = t.replace(/z/g, "s");
    for (const suf of ["ness", "ism", "ing", "ed", "es", "s"]) {
      if (w.endsWith(suf) && w.length - suf.length >= 4) return w.slice(0, -suf.length);
    }
    return w;
  };
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean).map(stem);
  const visible = useMemo(() => {
    return groups
      .filter((g) => group === "all" || g.id === group)
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => {
          if (!terms.length) return true;
          const hay = `${it.question} ${it.answer} ${it.postTitle}`.toLowerCase().replace(/z/g, "s");
          return terms.every((t) => hay.includes(t));
        }),
      }))
      .filter((g) => g.items.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups, group, q]);

  const count = visible.reduce((n, g) => n + g.items.length, 0);
  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition ${
      active ? "border-gold/60 bg-gold/15 text-gold-400" : "border-white/15 bg-white/[0.04] text-white/70 hover:text-white"
    }`;

  return (
    <div>
      <div className="sticky top-2 z-20 rounded-2xl border border-white/10 bg-navy-950/90 p-3 backdrop-blur">
        <label htmlFor="question-search" className="sr-only">Search questions</label>
        <input
          id="question-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: prayer, heaven, baptism, grief…"
          className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] text-white placeholder:text-white/45 focus:border-gold/50 focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={chip(group === "all")} aria-pressed={group === "all"} onClick={() => setGroup("all")}>
            All topics
          </button>
          {groups.map((g) => (
            <button key={g.id} type="button" className={chip(group === g.id)} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
              {g.title}
            </button>
          ))}
        </div>
        <p role="status" className="mt-2 px-1 text-[12px] text-white/55">
          {count} {count === 1 ? "question" : "questions"}
        </p>
      </div>

      {visible.map((g) => (
        <section key={g.id} aria-labelledby={`qg-${g.id}`} className="mt-10">
          <h2 id={`qg-${g.id}`} className="font-display text-2xl font-extrabold text-white">{g.title}</h2>
          <div className="mt-4 space-y-3">
            {g.items.map((it) => (
              <details key={it.id} id={it.id} className="group scroll-mt-40 rounded-2xl border border-white/10 bg-white/[0.04] p-5 open:border-gold/35">
                <summary className="cursor-pointer list-none pr-5 font-display text-[16px] font-bold leading-snug text-white">
                  {it.question}
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">{it.answer}</p>
                <Link href={`/blog/${it.slug}`} className="mt-3 inline-block text-[13px] font-bold text-gold-400 hover:underline">
                  Read the full article: {it.postTitle} →
                </Link>
              </details>
            ))}
          </div>
        </section>
      ))}

      {count === 0 && (
        <p className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center text-[15px] text-white/70">
          No questions match that yet. Try a simpler word, or{" "}
          <Link href="/blog" className="font-bold text-gold-400 underline">browse every article</Link>.
        </p>
      )}
    </div>
  );
}
