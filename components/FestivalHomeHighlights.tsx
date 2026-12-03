import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CrossIcon, Sparkle } from "@/components/icons";

export default function FestivalHomeHighlights() {
  return (
    <section id="explore-festival" aria-labelledby="explore-festival-heading" className="mx-auto max-w-md scroll-mt-6 px-4 pt-10">
      <h2 id="explore-festival-heading" className="mb-4 font-display text-3xl font-black text-white">
        Explore Jesus Festival
      </h2>
      <Link href="/history/2026" className="group block overflow-hidden rounded-[1.75rem] border border-gold/35 bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
        <div className="relative aspect-[16/8] overflow-hidden">
          <Image
            src="/photos/moment-community.webp"
            alt="Festival visitors and community ministries at Gage Park"
            fill
            sizes="(max-width: 448px) calc(100vw - 32px), 416px"
            className="object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="flex items-center gap-3 px-5 pb-5 pt-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-2xl font-black text-white">Revisit Jesus Festival 2026</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75">Step into the original homepage and revisit the lineup, photos and festival memories.</p>
          </div>
          <ArrowRight aria-hidden="true" width={20} height={20} className="shrink-0 text-gold-300" />
        </div>
      </Link>
      <div className="mt-3 grid gap-3 min-[375px]:grid-cols-2">
        <Link href="/jesus-festival-2027" className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-ink p-4 hover:border-gold/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
          <Sparkle aria-hidden="true" width={22} height={22} className="mb-3 text-gold-300" />
          <h3 className="font-display text-base font-black text-white">Jesus Festival 2027</h3>
          <p className="mt-1 text-sm leading-snug text-white/75">See what’s known and sign up for announcements.</p>
        </Link>
        <Link href="/i-said-yes" className="rounded-2xl border border-purple-300/30 bg-gradient-to-br from-purple-900/70 to-ink p-4 hover:border-purple-300/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
          <CrossIcon aria-hidden="true" width={22} height={22} className="mb-3 text-purple-200" />
          <h3 className="font-display text-base font-black text-white">New to following Jesus?</h3>
          <p className="mt-1 text-sm leading-snug text-white/75">Find practical steps for prayer, Scripture and baptism.</p>
        </Link>
      </div>
    </section>
  );
}
