// Haaks own icons, style «Каска» (Nasim 2026-11-29): 48px grid, thick round graphite line (follows the
// text colour) and one orange detail (class "a": filled accent with the line around it, "s": accent
// fill only). The accent turns white on orange buttons (--icon-accent in globals.css).
const icons = {
  home: '<path d="M8 22 24 9l16 13"/><path d="M12 19v20h24V19"/><rect class="a" x="20" y="27" width="8" height="12" rx="1.5"/>',
  feed: '<rect x="8" y="8" width="32" height="13" rx="3.5"/><rect x="8" y="27" width="32" height="13" rx="3.5"/><circle class="s" cx="15" cy="14.5" r="3"/><path d="M22 14.5h12M15 33.5h19"/>',
  search: '<circle cx="21" cy="21" r="12"/><path d="M30 30l9 9"/><path class="a" d="M15 21a6 6 0 0 1 6-6"/>',
  chart: '<path d="M8 40h32"/><rect x="11" y="24" width="6" height="12" rx="1.5"/><rect class="a" x="21" y="12" width="6" height="24" rx="1.5"/><rect x="31" y="19" width="6" height="17" rx="1.5"/>',
  quote: '<path d="M12 6h17l9 9v27H12z"/><path d="M29 6v9h9"/><path d="M17 23h12M17 30h7"/><path class="a" d="M30 40l9-9 3 3-9 9h-3z"/>',
  orders: '<rect x="6" y="17" width="36" height="23" rx="3.5"/><path d="M18 17v-5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5"/><path d="M6 27h36"/><rect class="a" x="20" y="24" width="8" height="6" rx="1.5"/>',
  invoice: '<path d="M11 6h26v36l-4.3-3-4.4 3-4.3-3-4.4 3-4.3-3-4.3 3z"/><circle class="a" cx="24" cy="20" r="6.5"/><path d="M17 31h14M17 36h8"/>',
  passport: '<rect x="6" y="10" width="36" height="28" rx="4"/><path class="a" d="M12 25a6 6 0 0 1 12 0z"/><path d="M11 25h14"/><path d="M14 31c1-2 2.5-3 4-3s3 1 4 3"/><path d="M29 20h8M29 26h8M29 32h5"/>',
  star: '<path class="a" d="M24 7l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L24 33.6l-10.4 5.5 2-11.6-8.5-8.2 11.7-1.7z"/>',
  image: '<rect x="6" y="9" width="36" height="30" rx="4"/><circle class="s" cx="17" cy="19" r="3.5"/><path d="M6 33l10-9 8 7 6-5 12 10"/>',
  camera: '<path d="M6 15h8l3-5h14l3 5h8v24H6z"/><circle cx="24" cy="26" r="7.5"/><circle class="s" cx="24" cy="26" r="3.2"/><circle class="s" cx="36" cy="20" r="1.8"/>',
  cart: '<rect class="a" x="9" y="26" width="13" height="8" rx="1.5"/><rect x="22" y="26" width="13" height="8" rx="1.5"/><rect x="15" y="18" width="13" height="8" rx="1.5"/><rect class="a" x="28" y="18" width="11" height="8" rx="1.5"/><path d="M6 38h36"/><path d="M33 8l6 6-4 4-6-6z"/>',
  plus: '<path d="M24 10v28M10 24h28"/>',
  arrow: '<path d="M9 24h30M27 12l12 12-12 12"/>',
  sparkle: '<path class="a" d="M22 6l3.6 10.4L36 20l-10.4 3.6L22 34l-3.6-10.4L8 20l10.4-3.6z"/><path d="M37 32l1.4 3.6L42 37l-3.6 1.4L37 42l-1.4-3.6L32 37l3.6-1.4z"/>',
  key: '<circle class="a" cx="16" cy="24" r="8"/><path d="M24 24h18M36 24v6M30 24v4"/>',
  user: '<path class="a" d="M12 22a12 12 0 0 1 24 0z"/><path d="M9 22h30"/><path d="M24 10v6"/><path d="M15 26a9 9 0 0 0 18 0"/><path d="M11 42c2-5 7-8 13-8s11 3 13 8"/>',
  share: '<path d="M24 6v24"/><path d="M16 14l8-8 8 8"/><path d="M10 24v14a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V24"/><circle class="s" cx="24" cy="34" r="2.5"/>',
  external: '<path d="M28 8h12v12"/><path d="M40 8L22 26"/><path d="M36 28v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2h10"/>',
  eyeOff: '<path d="M6 6l36 36"/><path d="M21 12.3c1-.2 2-.3 3-.3 10 0 17 8 19 12a26 26 0 0 1-5.2 6.8M13.2 13.2C8.8 16 6 20.4 5 24c2 4 9 12 19 12 3.4 0 6.4-.8 9-2.2"/><path class="a" d="M19.8 19.8a6 6 0 0 0 8.4 8.4"/>',
  undo: '<path d="M18 28 8 18l10-10"/><path d="M8 18h22a10 10 0 0 1 0 20h-6"/>',
  menu: '<path d="M8 14h32M8 24h32M8 34h20"/><circle class="s" cx="37" cy="34" r="3"/>',
  folder: '<path d="M6 12a2 2 0 0 1 2-2h10l4 4h18a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path class="a" d="M6 20h36v4H6z"/>',
  logout: '<path d="M30 8h8a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2h-8"/><path d="M20 16l-8 8 8 8M12 24h20"/>',
  alert: '<path d="M24 7 43 40H5z"/><path d="M24 19v9"/><circle class="s" cx="24" cy="34" r="2.2"/>',
  check: '<path d="M10 25l9 9 19-20"/>',
  clock: '<circle cx="24" cy="25" r="16"/><path class="a" d="M24 25V15a10 10 0 0 1 9.5 7z"/><path d="M24 15v10l7 4"/><path d="M19 5h10"/>',
  pin: '<path d="M24 42s-13-11.5-13-21a13 13 0 0 1 26 0c0 9.5-13 21-13 21z"/><circle class="a" cx="24" cy="20" r="5"/>',
  car: '<path d="M7 31v-7l5-10h24l5 10v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M7 24h34"/><circle class="a" cx="15" cy="34" r="4"/><circle class="a" cx="33" cy="34" r="4"/>',
  help: '<circle cx="24" cy="24" r="17"/><path d="M19 19a5 5 0 0 1 9.8 1.4c0 3.4-4.8 4-4.8 7.2"/><circle class="s" cx="24" cy="34" r="2.2"/>',
  close: '<path d="M12 12l24 24M36 12 12 36"/>',
  chevron: '<path d="M18 12l12 12-12 12"/>',
  bell: '<path d="M13 32V22a11 11 0 0 1 22 0v10l3 4H10z"/><path d="M20 40a4 4 0 0 0 8 0"/><circle class="a" cx="35" cy="12" r="5"/>',
  chat: '<path d="M7 10h26a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H17l-8 7v-7H7a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z"/><path class="a" d="M30 24h12v12h-3v5l-5-5h-4z"/><path d="M11 18h16M11 23h10"/>',
  euro: '<circle class="a" cx="24" cy="24" r="17"/><path d="M29.5 18a7.5 7.5 0 1 0 0 12"/><path d="M15 22h10M15 26.5h10"/>',
  calendar: '<rect x="7" y="10" width="34" height="30" rx="4"/><path d="M7 19h34M16 6v8M32 6v8"/><rect class="a" x="25" y="26" width="9" height="8" rx="1.5"/>',
  phone: '<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 37h6"/><rect class="a" x="18" y="11" width="12" height="4" rx="2"/>',
  mail: '<rect x="6" y="11" width="36" height="26" rx="4"/><path d="M7 13l17 13 17-13"/><circle class="a" cx="38" cy="12" r="5"/>',
  lock: '<rect class="a" x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/><path d="M24 29v5"/>',
  settings: '<circle class="a" cx="24" cy="24" r="5.5"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2"/><circle cx="24" cy="24" r="12"/>',
  trash: '<path d="M8 13h32"/><path d="M19 13V9h10v4"/><path d="M12 13l2 27h20l2-27"/><path class="a" d="M20 20v13M28 20v13"/>',
  download: '<path d="M24 7v22"/><path d="M15 21l9 9 9-9"/><path d="M9 33v5a2 2 0 0 0 2 2h26a2 2 0 0 0 2-2v-5"/>',
  edit: '<path d="M10 38h28"/><path class="a" d="M14 32l3-9 16-16 6 6-16 16z"/>',
  helmet: '<path class="a" d="M8 30a16 16 0 0 1 32 0z"/><path d="M5 30h38v4H5z"/><path d="M21 14h6v10h-6z"/>',
  handshake: '<path class="a" d="M5 24a9 9 0 0 1 18 0z"/><path d="M3 24h22"/><path d="M7 28a7 7 0 0 0 14 0"/><path d="M25 24a9 9 0 0 1 18 0z"/><path d="M23 24h22"/><path d="M27 28a7 7 0 0 0 14 0"/><path d="M4 43c1.5-4 5-6 10-6s8.5 2 10 6c1.5-4 5-6 10-6s8.5 2 10 6"/>',
  map: '<path d="M6 12l11-4 14 4 11-4v28l-11 4-14-4-11 4z"/><path d="M17 8v28M31 12v28"/><circle class="s" cx="24" cy="22" r="3"/>',
  card: '<rect x="5" y="11" width="38" height="26" rx="4"/><path d="M5 19h38"/><rect class="a" x="10" y="27" width="10" height="5" rx="1.5"/>',
  tools: '<path d="M10 38l14-14"/><path class="a" d="M26 22a8 8 0 0 1 11-11l-5 5 1 4 4 1 5-5a8 8 0 0 1-11 11z"/><path d="M8 34l6 6"/>',
  // 2026-12-04: icons that replace the last standard emoji (rocket, gift, trades…).
  rocket: '<path d="M24 5c7 5 10 13 10 21v8H14v-8c0-8 3-16 10-21z"/><circle class="a" cx="24" cy="20" r="4"/><path d="M14 27l-6 6v6l6-3M34 27l6 6v6l-6-3"/><path class="a" d="M19 34h10l-2 8h-6z"/>',
  gift: '<rect x="7" y="18" width="34" height="9" rx="2"/><path d="M10 27v13h28V27"/><path class="a" d="M21 18h6v22h-6z"/><path d="M24 18c-2-6-11-9-11-3 0 3 5 3 11 3zM24 18c2-6 11-9 11-3 0 3-5 3-11 3z"/>',
  flask: '<path d="M18 6h12M20 6v12L9 38a3 3 0 0 0 2.6 4h24.8A3 3 0 0 0 39 38L28 18V6"/><path class="a" d="M13.6 31h20.8l3 6.5a1.5 1.5 0 0 1-1.3 2H12a1.5 1.5 0 0 1-1.4-2z"/>',
  hand: '<path d="M16 26V11a3 3 0 0 1 6 0v12M22 22V8a3 3 0 0 1 6 0v14M28 22V10a3 3 0 0 1 6 0v16"/><path d="M34 20a3 3 0 0 1 6 0v8c0 9-6 15-14 15-6 0-9-3-12-7l-6-8a3 3 0 0 1 5-3.5l3 3.5"/><path class="a" d="M6 8a10 10 0 0 1 4-4M42 36a10 10 0 0 1-3 5"/>',
  mic: '<rect class="a" x="17" y="5" width="14" height="24" rx="7"/><path d="M10 22a14 14 0 0 0 28 0M24 36v7M17 43h14"/>',
  thumbUp: '<path class="a" d="M6 21h7v20H6z"/><path d="M13 21l7-14a4 4 0 0 1 6 4l-2 8h13a4 4 0 0 1 4 4.5l-2.5 14A4 4 0 0 1 34.5 41H13"/>',
  thumbDown: '<path class="a" d="M6 27h7V7H6z"/><path d="M13 27l7 14a4 4 0 0 0 6-4l-2-8h13a4 4 0 0 0 4-4.5l-2.5-14A4 4 0 0 0 34.5 7H13"/>',
  sun: '<circle class="a" cx="24" cy="24" r="8"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5"/>',
  eye: '<path d="M4 24c3-6 10-13 20-13s17 7 20 13c-3 6-10 13-20 13S7 30 4 24z"/><circle class="a" cx="24" cy="24" r="6"/>',
  hourglass: '<path d="M12 6h24M12 42h24M15 6c0 10 9 12 9 18s-9 8-9 18M33 6c0 10-9 12-9 18s9 8 9 18"/><path class="s" d="M17 40c1-6 7-8 7-10 0 2 6 4 7 10z"/>',
  fire: '<path d="M24 43c-8 0-14-5-14-13 0-9 8-12 8-22 5 3 9 8 9 13 2-1 3-3 3-6 5 4 8 9 8 15 0 8-6 13-14 13z"/><path class="a" d="M24 43c-4 0-6-3-6-6 0-4 4-6 5-10 4 3 7 6 7 10s-2 6-6 6z"/>',
  crane: '<path d="M14 42V8M20 42V8M14 14l6-6M14 22l6-6M14 30l6-6"/><path d="M6 8h36M20 8l8-4v4"/><path d="M36 8v14"/><rect class="a" x="31" y="22" width="10" height="9" rx="1.5"/><path d="M6 42h22"/>',
  building: '<path d="M9 42V8a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v34M31 18h7a2 2 0 0 1 2 2v22M5 42h38"/><path d="M15 13h4M23 13h3M15 20h4M23 20h3M15 27h4M23 27h3M35 25h1M35 31h1"/><rect class="a" x="16" y="34" width="8" height="8" rx="1"/>',
  inbox: '<path d="M6 26l6-17a2 2 0 0 1 2-1.4h20a2 2 0 0 1 2 1.4l6 17v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path class="a" d="M6 26h10l3 5h10l3-5h10v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M24 12v10M19 17l5 5 5-5"/>',
  shop: '<path d="M8 20v20h32V20"/><path class="a" d="M6 8h36l2 9a5 5 0 0 1-9 3 5 5 0 0 1-9 0 5 5 0 0 1-8 0 5 5 0 0 1-9 0 5 5 0 0 1-9-3z"/><path d="M20 40V29h8v11"/>',
  tap: '<path d="M20 28V10a3 3 0 0 1 6 0v12l9 2a4 4 0 0 1 3 4.6L36 40a4 4 0 0 1-4 3H22a4 4 0 0 1-3.3-1.7L12 32a3 3 0 0 1 4.4-4l3.6 3"/><path class="a" d="M13 12a10 10 0 0 1 20 0"/>',
  box: '<path d="M6 15l18-9 18 9v20l-18 9-18-9z"/><path d="M6 15l18 9 18-9M24 24v20"/><path class="a" d="M14 10.6l18 9V27l-5 2.5V22L9.5 13.2z"/>',
  bulb: '<path d="M17 32c0-4-6-7-6-15a13 13 0 0 1 26 0c0 8-6 11-6 15z"/><path d="M18 37h12M20 42h8"/><path class="a" d="M24 32V22l-4-4M24 22l4-4"/>',
  send: '<path d="M5 22 43 6 33 42l-9-13z"/><path class="a" d="M24 29l19-23-28 19 5 13z"/>',
  monitor: '<rect x="5" y="8" width="38" height="25" rx="3"/><path d="M17 42h14M24 33v9"/><rect class="a" x="10" y="13" width="12" height="7" rx="1.5"/>',
  doc: '<path d="M12 6h17l9 9v27H12z"/><path d="M29 6v9h9"/><path d="M17 31h14M17 36h9"/><rect class="a" x="17" y="17" width="9" height="8" rx="1.5"/>',
  toolbox: '<rect x="5" y="17" width="38" height="23" rx="3"/><path d="M17 17v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 27h38"/><rect class="a" x="13" y="23" width="6" height="8" rx="1.5"/><rect class="a" x="29" y="23" width="6" height="8" rx="1.5"/>',
  van: '<path d="M4 33V13a2 2 0 0 1 2-2h24v22M30 17h7l7 8v8"/><path d="M4 33h40"/><path class="a" d="M33 20h3.5l4.5 5h-8z"/><circle cx="13" cy="35" r="4"/><circle cx="35" cy="35" r="4"/>',
  bath: '<path d="M4 24h40M7 24v6a10 10 0 0 0 10 10h14a10 10 0 0 0 10-10v-6"/><path d="M12 40l-2 4M36 40l2 4M11 24V10a4 4 0 0 1 8 0"/><circle class="s" cx="26" cy="12" r="2.5"/><circle class="s" cx="32" cy="17" r="2"/><path class="a" d="M8 24h32v5a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7z"/>',
  tiles: '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M24 6v36M6 24h36"/><rect class="a" x="24" y="24" width="18" height="18" rx="0"/>',
  brush: '<path d="M8 6h28v12H8z"/><path d="M36 12h5v10H22v6"/><path class="a" d="M18 28h8v14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
  drop: '<path class="a" d="M11 30h26a13 13 0 0 1-26 0z"/><path d="M24 5s14 15 14 25a14 14 0 0 1-28 0C10 20 24 5 24 5z"/>',
  bolt: '<path class="a" d="M27 4 9 27h13l-3 17 20-25H26z"/>',
  roof: '<path class="a" d="M5 24 24 8l19 16z"/><path d="M11 24v16h26V24"/><path d="M20 40v-9h8v9"/>',
  plank: '<path d="M4 16l14-8 26 15-14 8z"/><path d="M4 16v8l26 15v-8M44 23v8L30 39"/><path class="a" d="M11 12l7-4 26 15-7 4z"/>',
  saw: '<path d="M4 34 30 14h5v20z"/><path class="s" d="M6 34l2.5 4 2.5-4 2.5 4 2.5-4 2.5 4 2.5-4 2.5 4 2.5-4 2.5 4 2.5-4 2.5 4 2.5-4z"/><rect class="a" x="35" y="11" width="9" height="18" rx="3"/>',
  trowel: '<path class="a" d="M5 30 25 10l13 13-20 20z"/><path d="M5 30 25 10l13 13-20 20zM31 17l7-7M36 8l4 4"/>',
  bricks: '<rect x="5" y="9" width="17" height="9" rx="1.5"/><rect class="a" x="26" y="9" width="17" height="9" rx="1.5"/><rect x="14" y="22" width="20" height="9" rx="1.5"/><rect x="5" y="35" width="17" height="9" rx="1.5"/><rect x="26" y="35" width="17" height="9" rx="1.5"/>',
  route: '<circle class="a" cx="12" cy="36" r="5"/><path d="M12 31V20a7 7 0 0 1 7-7h10a6 6 0 0 1 0 12H19a6 6 0 0 0 0 12h11"/><path d="M36 30s6 5 6 9a6 6 0 0 1-12 0c0-4 6-9 6-9z"/>',
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`hi ${className}`}
      aria-hidden
      // Fixed markup from this file only, never user text.
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}

export const ICON_NAMES = Object.keys(icons) as IconName[];
