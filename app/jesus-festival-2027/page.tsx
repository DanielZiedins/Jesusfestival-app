import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NotifyForm from "@/components/NotifyForm";
import { SITE } from "@/lib/content";
import { breadcrumbJsonLd, serializeJsonLd, webPageJsonLd } from "@/lib/seo";
import { ArrowRight } from "@/components/icons";

/**
 * The page for everyone searching "when is the next Jesus Festival?".
 *
 * Nothing about 2027 has been announced, so this page must never guess. Every
 * historical fact here is already published elsewhere in the app. Keep the
 * announcement copy and FAQ in sync when the team confirms 2027 details.
 */

const PATH = "/jesus-festival-2027";

const TITLE = "Jesus Festival 2027: Dates, Updates & How to Know First";
const DESCRIPTION =
  "Dates, venue and admission details for Jesus Festival 2027 have yet to be announced. Get official updates and revisit the 2026 festival at Gage Park in Hamilton.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
    images: [{ url: "/brand/banner.png", width: 1200, height: 600, alt: "Jesus Festival Hamilton" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/banner.png"],
  },
};

const WHEN_ANSWER = "Dates for Jesus Festival 2027 have not been announced. The most recent Jesus Festival took place September 4–5, 2026, at Gage Park in Hamilton, Ontario.";

const FAQS = [
  { question: "When is Jesus Festival 2027?", answer: WHEN_ANSWER },
  {
    question: "Where will Jesus Festival 2027 be held?",
    answer:
      "The venue for Jesus Festival 2027 has not been announced. Past festivals have been held at Gage Park, 1000 Main St E in Hamilton, Ontario.",
  },
  {
    question: "Will Jesus Festival 2027 be free?",
    answer:
      "Admission details for Jesus Festival 2027 have not been announced. Past festivals were free and open to all ages.",
  },
  {
    question: "How many times has Jesus Festival happened?",
    answer:
      "Three. The first Jesus Festival was in 2024, it returned in 2025, and the third was held September 4–5, 2026. The festival team reported 70+ salvations and 50+ baptisms from the 2026 weekend in its early post-event report.",
  },
  {
    question: "How do I find out when the next Jesus Festival is announced?",
    answer:
      "Join the Jesus Festival updates list on this page or follow the festival on Instagram (@jesusfestival.ca) and Facebook for dates, artists and volunteer announcements.",
  },
  {
    question: "Can I volunteer, sponsor or bring a vendor booth next year?",
    answer:
      "Volunteer, vendor and sponsorship details for 2027 have yet to be announced. Sign up for updates or email hello@jesusfestival.ca to contact the team.",
  },
];

const STORY = [
  { year: "2024", title: "The first yes", text: "Jesus Festival began in Hamilton — worship, Gospel hope, and a city gathering around the name of Jesus." },
  { year: "2025", title: "The fruit multiplied", text: "It returned with growing unity, baptisms, outreach, family joy, and testimonies pointing to Jesus." },
  { year: "2026", title: "A record weekend", text: "September 4–5 at Gage Park: early reports of 70+ salvations, 50+ baptisms, and a record turnout." },
];

export default function JesusFestival2027Page() {
  const pageJsonLd = webPageJsonLd({ path: PATH, name: TITLE, description: DESCRIPTION });
  const seriesJsonLd = {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    "@id": `${SITE.url}${PATH}#series`,
    name: "Jesus Festival Hamilton",
    description: "A festival of worship, the Gospel, baptisms and community. The 2024, 2025 and 2026 gatherings were free and took place at Gage Park in Hamilton, Ontario.",
    url: `${SITE.url}${PATH}`,
    organizer: { "@id": `${SITE.url}/#organization` },
    subEvent: { "@id": `${SITE.url}/#festival-2026` },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Jesus Festival", path: "/" },
    { name: "Jesus Festival 2027", path: PATH },
  ]);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 pb-20 pt-10 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([pageJsonLd, seriesJsonLd, faqJsonLd, breadcrumbs]) }}
      />

      <nav aria-label="Breadcrumb" className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/55">
        <Link href="/" className="hover:text-gold-400">Festival</Link>
        <span className="px-2">/</span>
        <span aria-current="page" className="text-white/80">2027</span>
      </nav>

      <header className="mt-8 grid overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-br from-purple-950 to-ink md:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-10">
          <h1 className="font-display text-[clamp(2.55rem,6vw,4.75rem)] font-black leading-[0.98] tracking-tight text-white">
            Jesus Festival <span className="block text-gold-300">2027</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85">{WHEN_ANSWER}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#festival-updates" className="inline-flex min-h-12 items-center rounded-xl bg-gold-400 px-4 py-3 text-sm font-black text-navy-950 hover:bg-gold-300">
              Get festival updates <span aria-hidden="true" className="ml-2">↓</span>
            </a>
            <Link href="/history/2026" className="inline-flex min-h-12 items-center rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white hover:border-gold-300">Revisit 2026</Link>
          </div>
        </div>
        <figure className="relative isolate min-h-52 overflow-hidden md:min-h-full">
          <Image src="/photos/moment-prayer.webp" alt="People praying together at the Gage Park fountain during a past Jesus Festival" fill sizes="(max-width: 767px) 100vw, 480px" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-ink to-transparent" />
          <figcaption className="absolute bottom-4 left-4 rounded-lg bg-ink px-3 py-2 text-xs text-white">From the Gage Park festival photo collection</figcaption>
        </figure>
      </header>

      <section id="festival-updates" aria-labelledby="updates-heading" className="mt-9 grid scroll-mt-6 items-start gap-6 rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 sm:p-8 md:grid-cols-2">
        <div>
          <h2 id="updates-heading" className="font-display text-3xl font-black text-white">Get the official announcement</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">Sign up for news about festival dates, artists and ways to serve. Venue and admission details for 2027 are still to be announced.</p>
          <div className="mt-4 flex flex-wrap gap-x-5">
            <a href="#faq-heading" className="inline-flex min-h-11 items-center text-sm font-bold text-gold-300 hover:underline">Read the festival FAQ</a>
            <a href="https://www.jesusfestival.ca/2027" className="inline-flex min-h-11 items-center text-sm font-bold text-gold-300 hover:underline">Festival website updates</a>
          </div>
        </div>
        <NotifyForm />
      </section>

      <section aria-labelledby="story-heading" className="mt-10">
        <h2 id="story-heading" className="text-[11px] font-black uppercase tracking-[0.22em] text-gold-400">
          The story so far
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {STORY.map((s) => (
              <li key={s.year} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-gold-300">{s.year}</p>
                  <h3 className="font-display text-lg font-extrabold text-white">{s.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-white/65">{s.text}</p>
                </div>
              </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="meantime-heading" className="mt-6">
        <h2 id="meantime-heading" className="text-[11px] font-black uppercase tracking-[0.22em] text-gold-400">
          Until then
        </h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {[
            { href: "/blog/jesus-festival-hamilton-2026-recap", emoji: "🔥", title: "Read the 2026 recap", sub: "70+ salvations, 50+ baptisms, and the stories behind them" },
            { href: "/history/2026", emoji: "🕰️", title: "Revisit the 2026 website", sub: "The original festival homepage, lineup and planning guides" },
            { href: "/i-said-yes", emoji: "🕊️", title: "Said yes to Jesus?", sub: "Seven practical first steps, prayer and baptism" },
            { href: "/photos", emoji: "📸", title: "Relive the weekend", sub: "Photos and testimonies from Gage Park" },
            { href: "/movement", emoji: "🌍", title: "Join the year-round mission", sub: "The festival is one weekend. The movement is every day." },
            { href: "/prayer", emoji: "🙏", title: "Pray with the community", sub: "Share a prayer request or pray for someone on the Prayer Wall" },
            { href: "/volunteer", emoji: "🙌", title: "Explore ways to serve", sub: "See how volunteers help welcome and serve Hamilton" },
            { href: "/blog/hamilton-evangelism-impact-partner-with-e3-canada", emoji: "🤝", title: "See the harvest, and help it grow", sub: "From Gage Park to the nations, and how to partner in what's next" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-gold/40 active:scale-[0.99]"
            >
              <span className="text-2xl" aria-hidden>{l.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[14px] font-extrabold text-white">{l.title}</span>
                <span className="mt-0.5 block text-[12px] leading-snug text-white/60">{l.sub}</span>
              </span>
              <ArrowRight width={16} height={16} className="shrink-0 text-gold-400" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="next-festival-faqs mt-10">
        <h2 id="faq-heading" className="scroll-mt-6 font-display text-2xl font-extrabold text-white">
          Questions about Jesus Festival 2027
        </h2>
        <div className="mt-4 space-y-2.5">
          {FAQS.map((f) => (
            <details key={f.question} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 font-display text-[14.5px] font-bold text-white [&::-webkit-details-marker]:hidden">
                <span>{f.question}</span>
                <span aria-hidden="true" className="text-xl leading-none text-gold-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-10 text-center font-display text-[15px] italic leading-relaxed text-white/75">
        &ldquo;Let us not become weary in doing good, for at the proper time we will reap a harvest
        if we do not give up.&rdquo;
        <span className="mt-1 block text-[11px] font-bold uppercase not-italic tracking-[0.2em] text-gold-400">
          Galatians 6:9
        </span>
      </p>
    </main>
  );
}
