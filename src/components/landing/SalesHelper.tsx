"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { getSalesHelper, type Pain } from "@/lib/sales-helper-i18n";
import { GuestStart } from "@/components/GuestStart";
import { GoogleButton } from "@/components/GoogleButton";
import { askSales } from "@/app/sales-actions";
import { getDemoDict } from "@/lib/demo-i18n";
import { Icon, type IconName } from "@/components/icons";

type Msg = { from: "bot" | "me"; text: string };
const OFFER_ICON: Record<Pain, IconName> = { few: "pin", agency: "handshake", papers: "invoice", late: "euro" };
type Step = "trade" | "source" | "pain" | "impl" | "need" | "done" | "free";
type Guest = { start: string; starting: string; startError: string; startLimit: string; google: string; loginError: string };

const SEEN = "haaks-helper-seen";
const FACE = "/staff/face-1.jpg"; // Anna, the same face as the digital employee in the cabinet
const store = {
  get(k: string) {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string) {
    try {
      sessionStorage.setItem(k, v);
    } catch {}
  },
};

// The floating sales helper «Anna» on the landing: pulses in the corner, after a few seconds pops a teaser
// that "types" its first message, then walks the visitor through SPIN questions to the guest start.
export function SalesHelper({ lang, guest }: { lang: Lang; guest: Guest }) {
  const d = getSalesHelper(lang);
  const demo = getDemoDict(lang);
  // Our icon above Sofia's "what Haaks does for you" line (instead of an emoji in the text).
  const offerIcon = (text: string) => {
    const key = (Object.keys(d.offer) as Pain[]).find((k) => d.offer[k] === text);
    return key ? OFFER_ICON[key] : null;
  };
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState<"off" | "typing" | "on">("off");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState<Step>("trade");
  const [pain, setPain] = useState<Pain>("few");
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const timers = useRef<number[]>([]);
  const body = useRef<HTMLDivElement>(null);

  // Teaser: 4 s after load, once per visit.
  useEffect(() => {
    if (store.get(SEEN)) return;
    const a = window.setTimeout(() => setTeaser("typing"), 4000);
    const b = window.setTimeout(() => setTeaser((t) => (t === "typing" ? "on" : t)), 5600);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, thinking, step]);

  // Bot messages come one by one, each after a short "typing…".
  const say = useCallback((lines: string[], next?: Step) => {
    let t = 0;
    lines.forEach((line, i) => {
      const wait = 650 + Math.min(line.length * 14, 1100);
      timers.current.push(window.setTimeout(() => setTyping(true), t));
      t += wait;
      timers.current.push(
        window.setTimeout(() => {
          setMsgs((m) => [...m, { from: "bot", text: line }]);
          setTyping(i < lines.length - 1);
          if (i === lines.length - 1 && next) setStep(next);
        }, t),
      );
      t += 250;
    });
  }, []);

  const start = () => {
    store.set(SEEN, "1");
    setTeaser("off");
    setOpen(true);
    if (msgs.length === 0) say([d.hello], "trade");
  };
  const dismiss = () => {
    store.set(SEEN, "1");
    setTeaser("off");
  };

  const answer = (label: string, then: () => void) => {
    setMsgs((m) => [...m, { from: "me", text: label }]);
    setStep("free");
    then();
  };

  const restart = () => {
    timers.current.forEach(clearTimeout);
    setMsgs([]);
    setTyping(false);
    setStep("trade");
    say([d.hello], "trade");
  };

  const ask = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (!q || thinking) return;
    setText("");
    const history = msgs;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setStep("free");
    setThinking(true);
    const res = await askSales(lang, history, q).catch(() => ({ ok: false as const, error: "failed" as const }));
    setThinking(false);
    if (res.ok) {
      setMsgs((m) => [...m, { from: "bot", text: res.text }]);
      setStep(res.cta ? "done" : "free");
    } else say([res.error === "limit" ? d.limit : d.aiOff], "done");
  };

  const chips: { label: string; go: () => void }[] =
    step === "trade"
      ? d.trade.opts.map((o) => ({ label: o, go: () => say([d.source.q], "source") }))
      : step === "source"
        ? d.source.opts.map((o) => ({ label: o, go: () => say([d.pain.q], "pain") }))
        : step === "pain"
          ? d.pain.opts.map((o) => ({
              label: o.label,
              go: () => {
                setPain(o.id);
                say([d.impl[o.id].q], "impl");
              },
            }))
          : step === "impl"
            ? d.impl[pain].opts.map((o) => ({ label: o.label, go: () => say([d.impl[pain].say(o.value), d.need[pain]], "need") }))
            : step === "need"
              ? d.needOpts.map((o, i) => ({
                  label: o,
                  go: () => say(i === 2 ? [d.doubt, d.offer[pain], d.free, demo.offer] : [d.how, d.offer[pain], d.free, demo.offer], "done"),
                }))
              : [];

  return (
    <div className="sh-root print:hidden">
      {open && (
        <div className="sh-panel" role="dialog" aria-label={d.name}>
          <div className="flex items-center gap-3 border-b border-line bg-white px-4 py-3">
            <span className="relative">
              <img src={FACE} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-orange-300" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-600" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold leading-tight">{d.name}</p>
              <p className="text-xs text-slate-500">{d.role}</p>
            </div>
            <button type="button" onClick={restart} title={d.restart} aria-label={d.restart} className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100">
              ↺<span className="hidden sm:inline"> {d.restart}</span>
            </button>
            <button type="button" onClick={() => setOpen(false)} aria-label={d.close} className="grid h-9 w-9 place-items-center rounded-full text-2xl text-slate-500 hover:bg-slate-100">
              ×
            </button>
          </div>

          <div ref={body} className="flex-1 space-y-2.5 overflow-y-auto bg-sand px-3 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={`sh-msg ${m.from === "bot" ? "sh-bot" : "sh-me"}`}>
                {m.from === "bot" ? (
                  <>
                    {offerIcon(m.text) && <Icon name={offerIcon(m.text)!} className="mb-1 block h-7 w-7" />}
                    <RichText text={m.text} />
                  </>
                ) : (
                  m.text
                )}
              </div>
            ))}
            {(typing || thinking) && (
              <div className="sh-msg sh-bot sh-typing" aria-label="…">
                <i />
                <i />
                <i />
              </div>
            )}
            {!typing && !thinking && chips.length > 0 && (
              <div className="flex flex-wrap justify-end gap-2 pt-1">
                {chips.map((c, i) => (
                  <button key={c.label} type="button" onClick={() => answer(c.label, c.go)} className="sh-chip" style={{ animationDelay: `${i * 70}ms` }}>
                    {c.label}
                  </button>
                ))}
              </div>
            )}
            {!typing && !thinking && step === "done" && (
              <div className="sh-cta space-y-2 pt-1">
                <GuestStart
                  demo
                  label={demo.open}
                  busyLabel={demo.opening}
                  errorText={guest.startError}
                  limitText={guest.startLimit}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-base font-bold text-white shadow-[0_5px_0_#000] active:translate-y-1 active:shadow-[0_1px_0_#000]"
                />
                <GuestStart
                  label={guest.start}
                  busyLabel={guest.starting}
                  errorText={guest.startError}
                  limitText={guest.startLimit}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-orange-500 to-orange-600 px-5 py-3.5 text-base font-bold text-white shadow-[0_5px_0_#9a3412] active:translate-y-1 active:shadow-[0_1px_0_#9a3412]"
                >
                  →
                </GuestStart>
                <GoogleButton label={guest.google} errorText={guest.loginError} />
              </div>
            )}
          </div>

          <form onSubmit={ask} className="flex gap-2 border-t border-line bg-white p-2.5">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={d.inputPh}
              maxLength={400}
              className="min-w-0 flex-1 rounded-xl border border-line bg-sand px-3 py-2.5 text-[15px] outline-none focus:border-orange-400"
            />
            <button type="submit" aria-label={d.send} className="grid w-11 place-items-center rounded-xl bg-orange-600 text-lg font-bold text-white">
              ➤
            </button>
          </form>
        </div>
      )}

      {!open && teaser !== "off" && (
        <div className="sh-teaser">
          <button type="button" onClick={dismiss} aria-label={d.close} className="absolute right-1.5 top-1 grid h-7 w-7 place-items-center rounded-full text-lg text-slate-400 hover:bg-slate-100">
            ×
          </button>
          <p className="pr-5 text-xs font-bold text-orange-700">{d.name}</p>
          {teaser === "typing" ? (
            <div className="sh-typing mt-1">
              <i />
              <i />
              <i />
            </div>
          ) : (
            <>
              <Typewriter text={d.teaser} />
              <button type="button" onClick={start} className="sh-yes mt-3 w-full rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_#9a3412]">
                {d.teaserYes} →
              </button>
            </>
          )}
        </div>
      )}

      {!open && (
        <button type="button" onClick={start} aria-label={d.open} className={`sh-fab ${teaser === "on" ? "sh-fab-call" : ""}`}>
          <span className="sh-ring" />
          <span className="sh-ring [animation-delay:1s]" />
          <img src={FACE} alt="" className="relative h-full w-full rounded-full object-cover" />
          <span className="sh-wave"><Icon name="hand" className="h-7 w-7 rounded-full bg-white p-1 text-ink shadow" /></span>
          <span className="sh-online" />
          {teaser !== "off" && <span className="sh-badge">1</span>}
        </button>
      )}
    </div>
  );
}

// The teaser's first message appears letter by letter, like someone typing it right now.
function Typewriter({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((x) => (x >= text.length ? x : x + 1)), 28);
    return () => clearInterval(id);
  }, [text]);
  return (
    <p className="mt-0.5 text-[15px] leading-snug" aria-label={text}>
      {text.slice(0, n)}
      {n < text.length && <span className="sh-caret" />}
    </p>
  );
}

// Sofia's AI answers come as light markdown: paragraphs, "- " lists and **bold**. Rendered as React
// elements (no HTML injection), so the answer reads in short blocks instead of one wall of text.
function RichText({ text }: { text: string }) {
  const bold = (line: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
    );
  const blocks = text.replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-2">
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const isList = lines.every((l) => /^[-•*]\s+/.test(l));
        if (isList)
          return (
            <ul key={i} className="space-y-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  <span>{bold(l.replace(/^[-•*]\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <span key={j}>
                {j > 0 && <br />}
                {/^[-•*]\s+/.test(l) ? "• " : ""}
                {bold(l.replace(/^[-•*]\s+/, ""))}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
