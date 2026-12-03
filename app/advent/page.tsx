import type { Metadata } from "next";
import Link from "next/link";
import AdventCalendar from "@/components/AdventCalendar";
import { SITE } from "@/lib/content";
import { ADVENT_READINGS, ADVENT_YEAR, adventSunday, passageUrl } from "@/lib/advent";
import { breadcrumbJsonLd, serializeJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/advent";
const TITLE = "Advent Calendar: 25 Days of Bible Readings to Christmas";
const DESCRIPTION =
  "A free interactive Advent calendar: one short Bible reading a day from December 1 to Christmas morning, from Genesis to Bethlehem. Tick off each day on your phone.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

const sunday = adventSunday(ADVENT_YEAR).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const christmasDay = new Date(Date.UTC(ADVENT_YEAR, 11, 25)).toLocaleDateString("en-CA", { weekday: "long", timeZone: "UTC" });

const FAQS = [
  {
    question: `When does Advent start in ${ADVENT_YEAR}?`,
    answer: `Advent ${ADVENT_YEAR} begins on ${sunday}, the fourth Sunday before Christmas Day (${christmasDay}, December 25). This calendar's readings run December 1–25 so the days match the date.`,
  },
  {
    question: "How long does each Advent reading take?",
    answer:
      "About five minutes. Each day is one short passage, a sentence on what it shows, and a link to read it free on Bible Gateway. Families with young children can read just one verse.",
  },
  {
    question: "Does this Advent calendar save my progress?",
    answer:
      "Yes. Tap \"Mark as read\" and your ticks are saved on your own phone or computer. There's no sign-up, and nothing is sent anywhere.",
  },
  {
    question: "What story does this Advent plan tell?",
    answer:
      "It follows God's promise of a Saviour through the whole Bible: the first promise in Genesis, the kings and prophets, four hundred years of silence, the birth narratives in Luke and Matthew, and the meaning of Christmas in John 1, Philippians 2 and John 3.",
  },
];

export default function AdventPage() {
  const jsonLd = [
    webPageJsonLd({ path: PATH, name: TITLE, description: DESCRIPTION }),
    breadcrumbJsonLd([
      { name: "Jesus Festival", path: "/" },
      { name: "Advent calendar", path: PATH },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "25-day Advent Bible reading plan",
      numberOfItems: ADVENT_READINGS.length,
      itemListElement: ADVENT_READINGS.map((r) => ({
        "@type": "ListItem",
        position: r.day,
        name: `December ${r.day}: ${r.title} (${r.ref})`,
        url: passageUrl(r.ref),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-5 pb-20 pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/60">
        <Link href="/" className="hover:text-gold-400">Festival</Link>
        <span className="px-2">/</span>
        <span aria-current="page" className="text-white/85">Advent</span>
      </nav>

      <header className="relative mt-6 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy-950 via-purple-900 to-gold-600/40 px-6 pb-8 pt-10 text-center">
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold-400/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-purple-500/30 blur-3xl" />
        <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute left-1/2 top-[38%] h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2">
          {[24, 44, 64, 84].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" strokeWidth="0.5" className="stroke-gold-300/25" />
          ))}
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i * Math.PI) / 8;
            return <line key={i} x1={100 + Math.cos(a) * 28} y1={100 + Math.sin(a) * 28} x2={100 + Math.cos(a) * 100} y2={100 + Math.sin(a) * 100} strokeWidth="0.35" className="stroke-gold-300/25" />;
          })}
        </svg>
        <div className="relative text-6xl drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]" aria-hidden>⭐</div>
        <p className="relative mt-4 text-[11px] font-black uppercase tracking-[0.26em] text-gold-300">December 1 → Christmas morning</p>
        <h1 className="relative mt-2 font-display text-[34px] font-extrabold leading-[1.06] text-white sm:text-[42px]">
          The Advent <span className="text-gradient-gold">Calendar</span>
        </h1>
        <p className="relative mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-white/80">
          Twenty-five doors. Five minutes a day. Follow one promise from a garden in Genesis to a manger in Bethlehem, and arrive at Christmas knowing why it matters.
        </p>
      </header>

      <p className="mt-6 text-[14px] leading-relaxed text-white/70">
        Read the day&apos;s passage, then tap <strong className="text-white">Mark as read</strong>. Your progress stays on this phone, with no
        sign-up. Want the commentary and a family version? It&apos;s all in the{" "}
        <Link href="/blog/advent-reading-plan" className="font-semibold text-gold-400 underline decoration-gold-400/35 underline-offset-2">
          Advent reading plan
        </Link>
        .
      </p>

      <div className="mt-8">
        <AdventCalendar />
      </div>

      <section aria-labelledby="advent-faq" className="mt-14">
        <h2 id="advent-faq" className="font-display text-2xl font-extrabold text-white">Questions</h2>
        <div className="mt-4 space-y-3">
          {FAQS.map((f) => (
            <details key={f.question} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 open:border-gold/35">
              <summary className="cursor-pointer list-none font-display text-[16px] font-bold text-white">{f.question}</summary>
              <p className="mt-3 text-[14px] leading-relaxed text-white/70">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/10 to-transparent p-7 text-center">
        <h2 className="font-display text-2xl font-bold text-white">Christmas is the easiest invitation of the year</h2>
        <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-white/70">
          Read the real story first, then invite one person to hear it with you.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <Link href="/blog/the-real-christmas-story" className="inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 font-display text-[15px] font-extrabold text-navy-950 shadow-glow">
            The real Christmas story →
          </Link>
          <Link href="/blog/how-to-share-your-faith-at-christmas" className="text-[13px] font-semibold text-white/75 underline decoration-white/30 underline-offset-2 hover:text-gold-400">
            7 ways to share your faith at Christmas
          </Link>
          <Link href="/blog/one-invitation-changes-everything" className="text-[13px] font-semibold text-white/75 underline decoration-white/30 underline-offset-2 hover:text-gold-400">
            One invitation changes everything
          </Link>
        </div>
      </section>

      <p className="mt-10 text-center text-[12px] text-white/55">
        Passages open on Bible Gateway (NIV). Brought to you by{" "}
        <a href={SITE.url} className="underline underline-offset-2">Jesus Festival Hamilton</a>.
      </p>
    </main>
  );
}
