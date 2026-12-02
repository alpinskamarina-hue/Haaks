"use client";

import { useEffect, useRef, useState } from "react";

// A number that runs from `from` to the value in `text` when it scrolls into view
// (e.g. commission 15% → 0%). Keeps the text's own prefix/suffix, so "%0" and "€0" both work.
export function CountUp({ text, from }: { text: string; from: number }) {
  const m = text.match(/^(\D*)(\d+)(\D*)$/);
  const to = m ? Number(m[2]) : 0;
  const [value, setValue] = useState(to);
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!m || !el.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / 1400);
        const eased = 1 - Math.pow(1 - k, 3);
        setValue(Math.round(from + (to - from) * eased));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      setValue(from);
      raf = requestAnimationFrame(step);
    });
    obs.observe(el.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, from]);

  return <span ref={el}>{m ? `${m[1]}${value}${m[3]}` : text}</span>;
}
