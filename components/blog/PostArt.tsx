import type { BlogSectionId } from "@/lib/blog";

/**
 * Article artwork drawn entirely in CSS and inline SVG: no image requests, so
 * it costs nothing on a congested park network and can never be the slow LCP.
 * Each blog section gets its own sky; the post's emoji is the subject.
 * Decorative only (aria-hidden): the title beside it carries the meaning.
 */
const THEMES: Record<BlogSectionId, { sky: string; glowA: string; glowB: string; ring: string }> = {
  // Dawn: purple night breaking into gold.
  "next-steps": {
    sky: "bg-gradient-to-br from-purple-900 via-navy-900 to-gold-600/40",
    glowA: "bg-gold-400/35",
    glowB: "bg-purple-500/30",
    ring: "stroke-gold-300/25",
  },
  // Fire: the harvest and the sending.
  mission: {
    sky: "bg-gradient-to-br from-navy-950 via-purple-900 to-orange-700/45",
    glowA: "bg-orange-500/30",
    glowB: "bg-gold-400/25",
    ring: "stroke-orange-300/25",
  },
  // Festival night in Gage Park.
  festival: {
    sky: "bg-gradient-to-br from-fuchsia-900/80 via-purple-900 to-navy-950",
    glowA: "bg-fuchsia-500/30",
    glowB: "bg-gold-400/20",
    ring: "stroke-fuchsia-300/25",
  },
  // Still water: everyday faith.
  faith: {
    sky: "bg-gradient-to-br from-sky-900/80 via-navy-900 to-purple-900",
    glowA: "bg-sky-400/25",
    glowB: "bg-purple-400/25",
    ring: "stroke-sky-300/25",
  },
};

function Rings({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 200" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[170%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2" aria-hidden>
      {[30, 52, 74, 96].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" strokeWidth="0.6" className={className} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={100 + Math.cos(a) * 34}
            y1={100 + Math.sin(a) * 34}
            x2={100 + Math.cos(a) * 100}
            y2={100 + Math.sin(a) * 100}
            strokeWidth="0.4"
            className={className}
          />
        );
      })}
    </svg>
  );
}

export default function PostArt({
  section,
  emoji,
  variant = "cover",
  className = "",
}: {
  section: BlogSectionId;
  emoji: string;
  variant?: "cover" | "tile";
  className?: string;
}) {
  const t = THEMES[section];
  if (variant === "tile") {
    return (
      <span aria-hidden className={`relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl ${t.sky} ${className}`}>
        <span className={`absolute -right-3 -top-3 h-10 w-10 rounded-full blur-xl ${t.glowA}`} />
        <span className="relative text-2xl">{emoji}</span>
      </span>
    );
  }
  return (
    <div aria-hidden className={`relative overflow-hidden rounded-3xl border border-white/10 ${t.sky} ${className}`}>
      <div className={`absolute -right-12 -top-16 h-56 w-56 rounded-full blur-3xl ${t.glowA}`} />
      <div className={`absolute -bottom-16 -left-10 h-48 w-48 rounded-full blur-3xl ${t.glowB}`} />
      <Rings className={t.ring} />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
      <span className="absolute inset-0 grid place-items-center text-[64px] drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:text-[80px]">{emoji}</span>
    </div>
  );
}
