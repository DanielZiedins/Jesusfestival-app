"use client";

import { useEffect, useState } from "react";
import { ADVENT_READINGS, ADVENT_WEEKS, passageUrl } from "@/lib/advent";

/**
 * The 25 doors. The server renders every reading in full, so the page works
 * (and is crawlable) with no JavaScript. After mount, and only then, the
 * calendar learns today's date in Hamilton and the reader's ticks from this
 * phone: reading the clock or localStorage during render would make the
 * server and client HTML disagree.
 */
const STORE = "jf-advent-read";

function hamiltonToday(): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", month: "numeric", day: "numeric" }).formatToParts(new Date());
  return { month: Number(parts.find((p) => p.type === "month")?.value), day: Number(parts.find((p) => p.type === "day")?.value) };
}

export default function AdventCalendar() {
  const [today, setToday] = useState<number | null>(null); // 1–25 in Advent, 0 before, 26 after
  const [read, setRead] = useState<Set<number>>(new Set());

  useEffect(() => {
    const { month, day } = hamiltonToday();
    setToday(month === 12 ? (day <= 25 ? day : 26) : month === 11 ? 0 : 26);
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "[]");
      if (Array.isArray(saved)) setRead(new Set(saved.filter((n) => Number.isInteger(n))));
    } catch {
      /* private mode: ticks just won't persist */
    }
  }, []);

  useEffect(() => {
    if (!today || today > 25 || /^#day-\d+$/.test(window.location.hash)) return;
    // Bring today's door into view once, without animating (and only if it's off-screen).
    const el = document.getElementById(`day-${today}`);
    if (el && el.getBoundingClientRect().top > window.innerHeight) el.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
  }, [today]);

  const toggle = (day: number) => {
    setRead((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      try {
        localStorage.setItem(STORE, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const [shared, setShared] = useState<number | null>(null);
  // Native share sheet on phones (WhatsApp, Messages, …); copy the text elsewhere.
  const share = async (day: number) => {
    const r = ADVENT_READINGS[day - 1];
    const url = `https://www.jesusfestival.app/advent#day-${day}`;
    const text = `Advent day ${day}: ${r.title} (${r.ref}). ${r.line}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "The Advent Calendar", text, url });
        return;
      }
      const copy = `${text}\n${url}`;
      try {
        await navigator.clipboard.writeText(copy);
      } catch {
        // Older browsers / unfocused pages: the selection-based copy still works.
        const ta = document.createElement("textarea");
        ta.value = copy;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setShared(day);
      setTimeout(() => setShared((d) => (d === day ? null : d)), 2000);
    } catch {
      /* share sheet dismissed */
    }
  };

  const done = read.size;
  const pct = Math.round((done / 25) * 100);

  return (
    <div>
      <div className="sticky top-2 z-10 rounded-2xl border border-white/10 bg-ink/92 p-4 backdrop-blur">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-[15px] font-extrabold text-white">
            {done === 25 ? "All 25 read. Merry Christmas!" : `${done} of 25 read`}
          </p>
          <p className="text-[12px] font-semibold text-white/60" aria-live="polite">
            {today === null
              ? "Saved on this phone"
              : today === 0
                ? "Begins December 1"
                : today <= 25
                  ? `Today is day ${today}`
                  : "Christmas has come"}
          </p>
        </div>
        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Advent readings completed" aria-valuemin={0} aria-valuemax={25} aria-valuenow={done}>
          <div className="h-full rounded-full bg-gradient-to-r from-purple-400 to-gold-400 transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {ADVENT_WEEKS.map((w) => (
        <section key={w.week} aria-labelledby={`week-${w.week}`} className="mt-10">
          <h2 id={`week-${w.week}`} className="font-display text-[22px] font-extrabold text-white">
            Week {w.week}: {w.name}
          </h2>
          <p className="mt-0.5 text-[13px] text-white/60">{w.sub}</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {ADVENT_READINGS.filter((r) => r.week === w.week).map((r) => {
              const isToday = today === r.day;
              const isRead = read.has(r.day);
              const isLast = r.day === 25;
              return (
                <li
                  key={r.day}
                  id={`day-${r.day}`}
                  className={`relative scroll-mt-28 overflow-hidden rounded-2xl border p-4 transition ${
                    isToday
                      ? "border-gold/70 bg-gradient-to-br from-gold/[0.16] via-purple-900/40 to-ink shadow-glow"
                      : isLast
                        ? "border-gold/40 bg-gradient-to-br from-gold/[0.10] to-purple-900/30"
                        : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-lg font-black ${
                        isRead ? "bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950" : isToday ? "bg-gold/25 text-gold-200" : "bg-purple-900/60 text-white/85"
                      }`}
                      aria-hidden
                    >
                      {isRead ? "✓" : isLast ? "⭐" : r.day}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-400">December {r.day}</p>
                        {isToday && <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-navy-950">Today</span>}
                      </div>
                      <h3 className="mt-1 font-display text-[16px] font-bold leading-snug text-white">{r.title}</h3>
                      <p className="mt-1 text-[13px] leading-snug text-white/65">{r.line}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <a
                          href={passageUrl(r.ref)}
                          target="_blank"
                          rel="noopener"
                          className="inline-flex min-h-9 items-center rounded-xl border border-gold/35 bg-gold/10 px-3 text-[12.5px] font-bold text-gold-300 hover:border-gold/60"
                        >
                          Read {r.ref} <span className="sr-only">(opens Bible Gateway)</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => toggle(r.day)}
                          aria-pressed={isRead}
                          className={`inline-flex min-h-9 items-center rounded-xl px-3 text-[12.5px] font-bold ${
                            isRead ? "bg-gold-400 text-navy-950" : "border border-white/15 bg-white/[0.05] text-white/80 hover:border-white/30"
                          }`}
                        >
                          {isRead ? "Read ✓" : "Mark as read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => share(r.day)}
                          className="inline-flex min-h-9 items-center rounded-xl border border-white/15 bg-white/[0.05] px-3 text-[12.5px] font-bold text-white/80 hover:border-white/30"
                          aria-label={`Share December ${r.day}'s reading`}
                        >
                          {shared === r.day ? "Copied ✓" : "Share"}
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
