"use client";

import { useEffect, useState } from "react";

/**
 * Reading progress + a share button for an article. Client-only so the article
 * page itself stays a fully static server component.
 */
export function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? Math.min(100, Math.round((h.scrollTop / max) * 100)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent" aria-hidden>
      <div
        className="h-full bg-gradient-to-r from-gold-400 to-ember transition-[width] duration-150"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ShareArticle({ title, url }: { title: string; url: string }) {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(null), 2400);
    return () => clearTimeout(t);
  }, [note]);

  async function share() {
    const text = `${title}: from the Jesus Festival blog`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setNote("Link copied 💛");
    } catch {
      /* cancelled share sheet — stay quiet */
    }
  }

  return (
    <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
      <button
        onClick={share}
        className="rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-[13px] font-bold text-gold-400 active:scale-95"
      >
        Share this article
      </button>
      {note && (
        <span role="status" className="text-[12px] font-semibold text-gold-400">
          {note}
        </span>
      )}
    </div>
  );
}

/**
 * "Listen" reads the article aloud with the device's own speech engine
 * (no audio files, no network). Hidden until mount and on browsers without
 * speechSynthesis. Text is spoken block by block because Chrome silently
 * stops a single long utterance after ~15 seconds.
 */
export function ListenButton({ targetId }: { targetId: string }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function chunks(): string[] {
    const root = document.getElementById(targetId);
    if (!root) return [];
    const nodes = root.querySelectorAll<HTMLElement>("h1, h2, h3, p, li, blockquote, summary");
    const out: string[] = [];
    nodes.forEach((n) => {
      if (n.closest("[data-listen-skip], nav, [aria-hidden]")) return;
      // A <p> inside a blockquote or li is spoken with its parent.
      if (n.tagName !== "BLOCKQUOTE" && n.tagName !== "LI" && n.parentElement?.closest("blockquote, li")) return;
      const t = (n.textContent || "").replace(/\s+/g, " ").trim();
      if (t) out.push(t);
    });
    return out;
  }

  function pickVoice(): SpeechSynthesisVoice | undefined {
    const voices = window.speechSynthesis.getVoices();
    for (const lang of ["en-CA", "en-GB", "en-US"]) {
      const v = voices.find((x) => x.lang === lang || x.lang.replace("_", "-") === lang);
      if (v) return v;
    }
    return voices.find((x) => x.lang.startsWith("en"));
  }

  function play() {
    const synth = window.speechSynthesis;
    if (state === "paused") {
      synth.resume();
      setState("playing");
      return;
    }
    synth.cancel();
    const parts = chunks();
    if (!parts.length) return;
    const voice = pickVoice();
    parts.forEach((text, i) => {
      const u = new SpeechSynthesisUtterance(text);
      if (voice) u.voice = voice;
      u.lang = voice?.lang || "en-CA";
      u.rate = 1;
      if (i === parts.length - 1) u.onend = () => setState("idle");
      u.onerror = (e) => {
        if (e.error !== "interrupted" && e.error !== "canceled") setState("idle");
      };
      synth.speak(u);
    });
    setState("playing");
  }

  function pause() {
    window.speechSynthesis.pause();
    setState("paused");
  }

  function stop() {
    window.speechSynthesis.cancel();
    setState("idle");
  }

  if (!supported) return null;

  const btn =
    "inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[12px] font-bold text-gold-400 active:scale-95";

  return (
    <span className="ml-auto flex items-center gap-2" data-listen-skip>
      {state === "playing" ? (
        <button type="button" onClick={pause} className={btn} aria-label="Pause reading aloud">
          <span aria-hidden>❚❚</span> Pause
        </button>
      ) : (
        <button type="button" onClick={play} className={btn} aria-label={state === "paused" ? "Resume reading aloud" : "Listen to this article"}>
          <span aria-hidden>▶</span> {state === "paused" ? "Resume" : "Listen"}
        </button>
      )}
      {state !== "idle" && (
        <button type="button" onClick={stop} className="text-[12px] font-semibold text-white/60 underline-offset-2 hover:underline">
          Stop
        </button>
      )}
    </span>
  );
}
