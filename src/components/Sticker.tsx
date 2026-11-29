// Haaks stickers (Nasim 2026-11-29): our builder in the orange hard hat for the important moments,
// instead of emoji. Drawn in code (sharp on every phone, a few hundred bytes each).

const BODY =
  '<path d="M40 160c3-28 22-42 45-42s42 14 45 42z" fill="#E8590C"/><path d="M62 124l10 36M108 124l-10 36" stroke="#F5F0E6" stroke-width="7"/>' +
  '<circle cx="85" cy="80" r="36" fill="#F2C9A0"/>' +
  '<path d="M47 70a38 38 0 0 1 76 0z" fill="#E8590C"/><rect x="41" y="66" width="88" height="10" rx="5" fill="#C24A0A"/><rect x="80" y="36" width="10" height="20" rx="4" fill="#C24A0A"/>';
const CHEEKS = '<circle cx="64" cy="98" r="5" fill="#F29C7A" opacity=".6"/><circle cx="106" cy="98" r="5" fill="#F29C7A" opacity=".6"/>';
const HAPPY_EYES = '<path d="M70 88q4-5 8 0M92 88q4-5 8 0" stroke="#1D1F22" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const DOT_EYES = '<circle cx="73" cy="89" r="4.5" fill="#1D1F22"/><circle cx="97" cy="89" r="4.5" fill="#1D1F22"/>';
const SMILE = '<path d="M72 100q13 13 26 0" stroke="#1D1F22" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>';
const COIN = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#F5B83D" stroke="#B45309" stroke-width="3"/><path d="M${x + r * 0.35} ${y - r * 0.35}a${r * 0.5} ${r * 0.5} 0 1 0 0 ${r * 0.7}M${x - r * 0.5} ${y - r * 0.1}h${r * 0.55}M${x - r * 0.5} ${y + r * 0.15}h${r * 0.55}" stroke="#B45309" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

const STICKERS = {
  // Client said «Akkoord».
  akkoord: {
    bg: "#E3F4E8",
    art:
      BODY + HAPPY_EYES + SMILE + CHEEKS +
      '<circle cx="146" cy="42" r="16" fill="#15803D"/><path d="M138 42l6 6 10-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  // Invoice paid.
  paid: {
    bg: "#FDEBDD",
    art:
      BODY + HAPPY_EYES +
      '<path d="M70 99q15 18 30 0z" fill="#1D1F22" stroke="#1D1F22" stroke-width="3" stroke-linejoin="round"/><path d="M78 106q7 4 14 0" stroke="#E86A5A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      CHEEKS + COIN(30, 44, 14) + COIN(142, 34, 12) + COIN(150, 78, 9),
  },
  // A fitting job nearby.
  newJob: {
    bg: "#FDEBDD",
    art:
      BODY +
      '<circle cx="73" cy="89" r="5" fill="#1D1F22"/><circle cx="97" cy="89" r="5" fill="#1D1F22"/><circle cx="74.5" cy="87.5" r="1.6" fill="#fff"/><circle cx="98.5" cy="87.5" r="1.6" fill="#fff"/>' +
      '<ellipse cx="85" cy="105" rx="6" ry="7" fill="#1D1F22"/><path d="M66 76q7-5 13-1M91 75q6-4 13 1" stroke="#1D1F22" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(118 18)"><path d="M14 4a14 14 0 0 1 14 14c0 11-14 24-14 24S0 29 0 18A14 14 0 0 1 14 4z" fill="#E8590C" stroke="#fff" stroke-width="3"/><circle cx="14" cy="18" r="5" fill="#fff"/></g>' +
      '<path d="M28 34l6 6M22 52h8M34 22l2 8" stroke="#E8590C" stroke-width="4" stroke-linecap="round"/>',
  },
  // A document expires soon.
  expiring: {
    bg: "#FDF0DC",
    art:
      BODY + DOT_EYES +
      '<path d="M65 82l12-3M105 82l-12-3" stroke="#1D1F22" stroke-width="3" stroke-linecap="round"/><path d="M74 106q11-7 22 0" stroke="#1D1F22" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M112 84q4 7 0 10q-4-3 0-10z" fill="#7EC8F0"/>' +
      '<g transform="translate(116 14)"><rect x="0" y="0" width="38" height="46" rx="5" fill="#fff" stroke="#1D1F22" stroke-width="3"/><path d="M8 12h22M8 20h16" stroke="#1D1F22" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="38" r="12" fill="#B45309"/><path d="M30 31v7l4 3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>',
  },
  // Hello / welcome.
  welcome: {
    bg: "#FDEBDD",
    art:
      BODY + HAPPY_EYES + SMILE + CHEEKS +
      '<g transform="rotate(-14 146 70)"><rect x="132" y="56" width="28" height="30" rx="10" fill="#F2C9A0"/><rect x="133" y="38" width="6" height="22" rx="3" fill="#F2C9A0"/><rect x="140.5" y="34" width="6" height="24" rx="3" fill="#F2C9A0"/><rect x="148" y="36" width="6" height="22" rx="3" fill="#F2C9A0"/><rect x="155" y="42" width="5.5" height="18" rx="2.75" fill="#F2C9A0"/><rect x="124" y="66" width="14" height="6" rx="3" transform="rotate(-40 131 69)" fill="#F2C9A0"/></g>' +
      '<path d="M128 30q4-6 10-6M164 40q6 0 9 5" stroke="#E8590C" stroke-width="4" fill="none" stroke-linecap="round"/>',
  },
  // Everything done: relaxed with coffee.
  allDone: {
    bg: "#E3F4E8",
    art:
      BODY + HAPPY_EYES + SMILE + CHEEKS +
      '<g transform="translate(118 92)"><rect x="0" y="0" width="28" height="30" rx="5" fill="#fff" stroke="#1D1F22" stroke-width="3"/><path d="M28 8h5a6 6 0 0 1 0 12h-5" stroke="#1D1F22" stroke-width="3" fill="none"/><rect x="3" y="10" width="22" height="5" fill="#E8590C"/></g>' +
      '<path d="M124 82q-3-6 1-11M134 82q-3-6 1-11" stroke="#A8A197" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M26 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#15803D"/>',
  },
  // No jobs yet: looking around.
  noJobs: {
    bg: "#EFEBE4",
    art:
      BODY + DOT_EYES +
      '<path d="M76 104h18" stroke="#1D1F22" stroke-width="3.5" stroke-linecap="round"/>' +
      '<g transform="translate(108 18)"><circle cx="22" cy="22" r="17" fill="#fff" stroke="#1D1F22" stroke-width="5"/><path d="M34 34l14 14" stroke="#1D1F22" stroke-width="7" stroke-linecap="round"/><path d="M14 20a8 8 0 0 1 8-8" stroke="#E8590C" stroke-width="4" fill="none" stroke-linecap="round"/></g>',
  },
  // A new review.
  review: {
    bg: "#FDF0DC",
    art:
      BODY + HAPPY_EYES + SMILE + CHEEKS +
      '<path d="M146 14l6 12 13 2-9.5 9 2.3 13L146 44l-11.8 6 2.3-13-9.5-9 13-2z" fill="#F5B83D" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M30 30l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="#F5B83D"/>',
  },
} as const;

export type StickerName = keyof typeof STICKERS;
export const STICKER_NAMES = Object.keys(STICKERS) as StickerName[];

export function Sticker({ name, size = 96, className = "" }: { name: StickerName; size?: number; className?: string }) {
  const s = STICKERS[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 170 170"
      className={`shrink-0 ${className}`}
      aria-hidden
      // Fixed markup from this file only, never user text.
      dangerouslySetInnerHTML={{ __html: `<rect width="170" height="170" rx="40" fill="${s.bg}"/>${s.art}` }}
    />
  );
}
