"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ADVENT_READINGS } from "@/lib/advent";

/**
 * A seasonal door to /advent on the home screen. It decides whether to show
 * itself after mount, from the date in Hamilton, so the prerendered page
 * never carries a stale "today" and hydration stays clean. It sits below the
 * fold, so appearing late shifts nothing the visitor is looking at.
 *
 * Window: Nov 20 – Jan 6 (Epiphany). Before Dec 1 it counts down; Dec 1–25
 * it names today's reading; after Christmas it says so.
 */
type Phase = { kind: "soon"; days: number } | { kind: "today"; day: number } | { kind: "after" };

function phaseNow(): Phase | null {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", month: "numeric", day: "numeric" }).formatToParts(new Date());
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  if (month === 11 && day >= 20) return { kind: "soon", days: 31 - day };
  if (month === 12) return day <= 25 ? { kind: "today", day } : { kind: "after" };
  if (month === 1 && day <= 6) return { kind: "after" };
  return null;
}

export default function AdventHomeCard() {
  const [phase, setPhase] = useState<Phase | null>(null);
  useEffect(() => setPhase(phaseNow()), []);
  if (!phase) return null;

  const reading = phase.kind === "today" ? ADVENT_READINGS[phase.day - 1] : null;
  const eyebrow = phase.kind === "today" ? `Advent · Day ${phase.day} of 25` : phase.kind === "soon" ? "Advent begins December 1" : "Merry Christmas";
  const title = reading ? reading.title : phase.kind === "soon" ? "25 days to Christmas" : "The promise was kept";
  const sub = reading
    ? `Today: ${reading.ref}. ${reading.line}`
    : phase.kind === "soon"
      ? `Starts in ${phase.days} day${phase.days === 1 ? "" : "s"}. Five minutes a day, Genesis to Bethlehem.`
      : "Revisit the 25 readings, from a garden in Genesis to a manger in Bethlehem.";

  return (
    <section className="mt-6 px-4" aria-label="Advent calendar">
      <div className="mx-auto max-w-md">
        <Link
          href="/advent"
          className="group relative block overflow-hidden rounded-[2rem] border border-gold/40 bg-gradient-to-br from-navy-950 via-purple-900 to-gold-600/40 p-6 active:scale-[0.99]"
        >
          <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-gold-400/30 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-gold/60 bg-gold/10 text-3xl">
              {phase.kind === "today" ? <span className="font-display text-2xl font-black text-gold-200">{phase.day}</span> : "⭐"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-black uppercase tracking-[0.22em] text-gold-300">{eyebrow}</span>
              <span className="mt-1 block font-display text-2xl font-black leading-tight text-white">{title}</span>
              <span className="mt-1 block text-[13px] leading-snug text-white/75">{sub}</span>
            </span>
            <span aria-hidden className="shrink-0 text-gold-300 transition group-hover:translate-x-0.5">→</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
