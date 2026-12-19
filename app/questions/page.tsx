import type { Metadata } from "next";
import Link from "next/link";
import QuestionFinder, { type FinderGroup } from "@/components/QuestionFinder";
import { BLOG_POSTS, postSection } from "@/lib/blog";
import { SITE } from "@/lib/content";
import { breadcrumbJsonLd, serializeJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "Faith Questions Answered: Jesus, Prayer, the Bible and More";
const DESCRIPTION =
  "Plain, honest answers to the questions people ask about Jesus, prayer, the Bible, baptism, heaven, doubt, grief and Christmas, each linked to a full article.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/questions" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/questions", type: "website" },
};

const GROUPS: { id: string; title: string; match: (slug: string) => boolean }[] = [
  { id: "next-steps", title: "Starting out", match: (s) => postSection(s) === "next-steps" },
  { id: "faith", title: "Faith & life", match: (s) => postSection(s) === "faith" },
];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}

export default function QuestionsPage() {
  const seen = new Set<string>();
  const groups: FinderGroup[] = GROUPS.map((g) => ({
    id: g.id,
    title: g.title,
    items: BLOG_POSTS.filter((p) => g.match(p.slug) && p.faqs?.length).flatMap((p) =>
      (p.faqs ?? []).map((f) => {
        let id = slugify(f.question);
        while (seen.has(id)) id += "-2";
        seen.add(id);
        return { question: f.question, answer: f.answer, slug: p.slug, postTitle: p.title, id };
      }),
    ),
  })).filter((g) => g.items.length);

  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const articles = new Map<string, string>();
  groups.forEach((g) => g.items.forEach((it) => articles.set(it.slug, it.postTitle)));

  const page = webPageJsonLd({ path: "/questions", name: TITLE, description: DESCRIPTION });
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Articles answering common faith questions",
    numberOfItems: articles.size,
    itemListElement: [...articles].map(([slug, name], i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/blog/${slug}`,
      name,
    })),
  };
  const crumbs = breadcrumbJsonLd([
    { name: "Jesus Festival", path: "/" },
    { name: "Faith questions", path: "/questions" },
  ]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([page, list, crumbs]) }} />

      <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
        <Link href="/" className="hover:text-gold-400">Jesus Festival</Link>
        <span className="px-2">/</span>
        <span aria-current="page">Faith questions</span>
      </nav>

      <header className="mt-10 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">Honest questions · plain answers</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          Faith questions, <span className="text-gradient-gold">answered</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/65">
          {total} questions people really ask about Jesus, prayer, the Bible, baptism, heaven, doubt and grief. Short answers here, the full story one tap away.
        </p>
      </header>

      <div className="mt-10">
        <QuestionFinder groups={groups} />
      </div>

      <section className="mt-14 rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/10 to-transparent p-7 text-center sm:p-9">
        <h2 className="font-display text-2xl font-extrabold text-white">Still have a question?</h2>
        <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-white/65">
          Start with who Jesus is, or if you've already said yes, tell us so we can pray for you.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/blog/who-is-jesus" className="rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3 font-display text-sm font-extrabold text-navy-950 shadow-glow">Who is Jesus?</Link>
          <Link href="/i-said-yes" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white">I said yes to Jesus</Link>
        </div>
      </section>
    </main>
  );
}
