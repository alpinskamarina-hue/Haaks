"use client";

import { useEffect, useLayoutEffect, useRef, useState, useTransition } from "react";
import { likeQuote } from "@/app/quote-actions";
import { QUOTE_COOKIE } from "@/lib/daily-quotes";
import { Icon } from "@/components/icons";

type Labels = { title: string; share: string; hide: string; saved: string; brand: string };

// The 👍 number is shown once a few builders liked the phrase, so it never looks empty.
const SHOW_COUNT_FROM = 5;

// Break a phrase into lines that fit the picture.
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// A square picture of the phrase with the Haaks name, drawn in the phone (any language, no server).
async function makePicture(text: string, brand: string) {
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#fb923c");
  bg.addColorStop(1, "#9a3412");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.beginPath();
  ctx.arc(size - 60, 60, 260, 0, Math.PI * 2);
  ctx.fill();
  // Our sun icon (the same drawing as in src/components/icons.tsx), white, 120 px.
  ctx.save();
  ctx.translate(80, 110);
  ctx.scale(2.5, 2.5);
  ctx.strokeStyle = "#ffffff";
  ctx.fillStyle = "#ffffff";
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(24, 24, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke(new Path2D("M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5"));
  ctx.restore();
  ctx.fillStyle = "#ffffff";
  let fontSize = 76;
  let lines: string[] = [];
  for (; fontSize >= 48; fontSize -= 4) {
    ctx.font = `800 ${fontSize}px system-ui, -apple-system, Roboto, sans-serif`;
    lines = wrap(ctx, text, size - 180);
    if (lines.length * fontSize * 1.25 < 560) break;
  }
  ctx.fillStyle = "#ffffff";
  const top = 290 + (560 - lines.length * fontSize * 1.25) / 2;
  lines.forEach((l, i) => ctx.fillText(l, 90, top + (i + 1) * fontSize * 1.25 - fontSize * 0.25));
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(90, 945, 64, 64, 14);
  ctx.fill();
  ctx.fillStyle = "#ea580c";
  ctx.font = "800 40px system-ui, sans-serif";
  ctx.fillText("H", 108, 992);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 34px system-ui, sans-serif";
  ctx.fillText(brand, 176, 990);
  return new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
}

// Seconds the phrase stays after the builder scrolled down, before it fades away.
const FADE_AFTER_SECONDS = 4;
// How far down (px) counts as «scrolled down».
const SCROLL_PX = 80;

// Seen today: the phrase does not come back until tomorrow.
function markSeen(day: string) {
  document.cookie = `${QUOTE_COOKIE}=${day}; path=/; max-age=${2 * 86400}; samesite=lax`;
}

// «Фраза дня»: one short phrase on top of the home screen, 👍, share as a picture, ✕ until tomorrow.
// Nasim 2026-11-29: it shows once a day and goes away by itself: a few seconds after the builder
// scrolls down, or as soon as they open another section.
export function DailyQuote({ day, dayLabel, text, labels, liked: likedAtStart, count }: { day: string; dayLabel: string; text: string; labels: Labels; liked: boolean; count: number }) {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);
  const [liked, setLiked] = useState(likedAtStart);
  const [note, setNote] = useState<string | null>(null);
  const [, start] = useTransition();
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    // Already seen today (for example, the home page came back from the browser's memory).
    if (document.cookie.split("; ").includes(`${QUOTE_COOKIE}=${day}`)) {
      setHidden(true);
      return;
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (timer || window.scrollY < SCROLL_PX) return;
      markSeen(day);
      timer = setTimeout(() => setFading(true), FADE_AFTER_SECONDS * 1000);
    };
    // Opening another section (any link or tab): the phrase was seen.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href]")) markSeen(day);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, [day]);

  // After the fade: take the card out without making the page jump under the builder's finger.
  // Keep the block under the card where it is on screen. Some browsers do this themselves, others
  // (Safari) do not, so measure before and after and move the page only by what is left.
  const anchor = useRef<{ el: Element; top: number } | null>(null);
  function remove() {
    const next = box.current?.nextElementSibling;
    if (next) anchor.current = { el: next, top: next.getBoundingClientRect().top };
    setHidden(true);
  }
  // The fade takes 0.7 s, then the card goes.
  useEffect(() => {
    if (!fading) return;
    const t = setTimeout(remove, 750);
    return () => clearTimeout(t);
  }, [fading]);
  useLayoutEffect(() => {
    const a = anchor.current;
    if (!hidden || !a) return;
    anchor.current = null;
    const shift = a.el.getBoundingClientRect().top - a.top;
    if (shift) window.scrollBy(0, shift);
  }, [hidden]);

  if (hidden) return null;
  const shown = count + (liked ? 1 : 0) - (likedAtStart ? 1 : 0);

  async function share() {
    const blob = await makePicture(text, labels.brand);
    if (!blob) return;
    const file = new File([blob], "haaks.png", { type: "image/png" });
    const message = `${text}\n— Haaks`;
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], text: message }).catch(() => {});
      return;
    }
    // Computer: save the picture.
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "haaks.png";
    a.click();
    setNote(labels.saved);
  }

  return (
    <section
      ref={box}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 p-4 text-white shadow-sm transition-opacity duration-700 ${fading ? "opacity-0" : ""}`}
    >
      <span className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <button
        type="button"
        aria-label={labels.hide}
        title={labels.hide}
        onClick={() => {
          markSeen(day);
          setHidden(true);
        }}
        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-lg text-white/80 hover:bg-white/15"
      >
        ✕
      </button>
      <p className="text-xs font-bold uppercase tracking-wide text-white/90">{labels.title}</p>
      <p className="mb-3 mt-2 pr-6 text-xl font-extrabold leading-snug">{text}</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <button
          type="button"
          onClick={() => {
            const on = !liked;
            setLiked(on);
            start(() => likeQuote(on));
          }}
          className={`rounded-full px-3 py-1.5 font-semibold ${liked ? "bg-white text-orange-700" : "bg-white/20"}`}
        >
          <Icon name="thumbUp" className="ic" />
          {shown >= SHOW_COUNT_FROM ? ` ${shown}` : ""}
        </button>
        <button type="button" onClick={share} className="rounded-full bg-white/20 px-3 py-1.5 font-semibold">
          ↗ {labels.share}
        </button>
        <span className="ml-auto text-xs text-white/85">{note ?? dayLabel}</span>
      </div>
    </section>
  );
}
