import type { CSSProperties } from "react";
import type { LandingV2Dict } from "@/lib/landing-v2-i18n";
import { Icon } from "@/components/icons";

// Small looping scenes for the landing (styles in src/app/landing.css). Pure CSS, no JavaScript.

export function HeroPhone({ d }: { d: LandingV2Dict }) {
  const p = d.phone;
  return (
    <div className="lx-scene" aria-hidden="true">
      <div className="lx-phone">
        <div className="lx-screen">
          <div className="lx-sh">
            <span>07:12</span>
            <span>{p.feed} · Utrecht</span>
          </div>
          <div className="lx-map">
            <div className="lx-road" />
            <svg width="260" height="145" className="absolute left-0 top-0">
              <path className="lx-route" d="M86 92 Q140 36 180 42" />
            </svg>
            <div className="lx-me" />
            <div className="lx-ring" />
            <div className="lx-pin" />
          </div>
          <div className="lx-note lx-n1">
            <span className="lx-tag">{p.permitTag}</span>
            <b>{p.permitTitle}</b>
            <small>{p.permitMeta}</small>
          </div>
          <div className="lx-note lx-n2">
            <span className="lx-tag">{p.letterTag}</span>
            <b>„Beste bewoner, ik ben tegelzetter…”</b>
            <small>{p.letterMeta}</small>
          </div>
          <div className="lx-note lx-n3">
            <b><Icon name="check" className="ic" /> Akkoord · €4 850</b>
            <small>{p.akkoordMeta}</small>
          </div>
        </div>
      </div>
      <div className="lx-float lx-f1">
        <i>+3</i>
        {p.float[0]}
      </div>
      <div className="lx-float lx-f2">
        <i>NL</i>
        {p.float[1]}
      </div>
      <div className="lx-float lx-f3">
        <i>€</i>
        {p.float[2]}
      </div>
    </div>
  );
}

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function PainScene({ n, d }: { n: number; d: LandingV2Dict }) {
  const v = d.pv;
  const scenes = [
    <>
      <div className="lx-wal">{v.yourWork}</div>
      <div className="lx-mid">
        {v.middleman}
        <b>−15%</b>
        {v.perContact}
      </div>
      <span className="lx-coin">€</span>
      <span className="lx-coin lx-d1">€</span>
      <span className="lx-coin lx-d2">€</span>
      <div className="lx-minus">{v.perMonth}</div>
    </>,
    <>
      <div className="lx-card lx-ja">
        <b>{v.job}</b>
        <span className="lx-mut">{v.jobPlace}</span>
      </div>
      <div className="lx-card lx-jb">
        <b><Icon name="check" className="ic" /> {v.taken}</b>
        <span className="lx-mut">{v.takenBy}</span>
      </div>
      <div className="lx-late">{v.youLate}</div>
    </>,
    <>
      <div className="lx-card lx-letter">
        <b>Geachte heer/mevrouw,</b>
        <div className="lx-ln" />
        <div className="lx-ln" style={{ width: "80%" }} />
        <div className="lx-ln" style={{ width: "92%" }} />
        <div className="lx-ln" style={{ width: "60%" }} />
      </div>
      <span className="lx-qm" style={{ left: 22, top: 36 }}>
        ?
      </span>
      <span className="lx-qm" style={{ right: 26, top: 110, animationDelay: ".7s" }}>
        ?
      </span>
    </>,
    <>
      {["Offerte", "Factuur", "BTW", "VCA"].map((t, k) => (
        <div key={t} className="lx-paper" style={{ ...i(k), zIndex: 4 - k, animationDelay: `${k * 0.15}s` }}>
          {t}
          <i />
          <i style={{ width: "70%" }} />
          <i />
        </div>
      ))}
      <div className="lx-clock">23:00</div>
    </>,
    <>
      <div className="lx-card lx-inv">
        <span className="lx-mut">Factuur 2026-014</span>
        <strong>€ 3 240</strong>
        <span className="lx-stamp">{v.unpaid}</span>
      </div>
      <div className="lx-days">
        <span className="lx-ctr">
          <span>
            <i>30</i>
            <i>45</i>
            <i>60</i>
            <i>30</i>
          </span>
        </span>
        <small>{v.daysWait}</small>
      </div>
    </>,
    <>
      <div className="lx-card lx-co" style={{ left: 14 }}>
        {v.company}
      </div>
      <div className="lx-card lx-co" style={{ right: 14 }}>
        {v.you}
      </div>
      <div className="lx-link" />
      <div className="lx-x"><Icon name="close" className="ic" /></div>
      <div className="lx-q">
        {v.dbaQ[0]}
        <b>{v.dbaQ[1]}</b>
        {v.dbaQ[2]} · Wet DBA
      </div>
    </>,
  ];
  return (
    <div className="lx-vis" aria-hidden="true">
      <div className="lx-c">{scenes[n]}</div>
    </div>
  );
}

export function FeatureScene({ n, d, lang }: { n: number; d: LandingV2Dict; lang: string }) {
  const f = d.fv;
  const scenes = [
    <>
      <div className="lx-tabs">
        {f.tabs.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      {[0, 1, 2].map((k) => (
        <div key={k} className="lx-card lx-fc" style={{ top: 52 + k * 44, animationDelay: `${k * 0.5}s` }}>
          <span className="lx-bar" />
          <em>{["2 km", "5 km", "8 km"][k]}</em>
        </div>
      ))}
    </>,
    <>
      <div className="lx-card lx-msg" style={{ top: 18 }}>
        <span className="lx-lang">{lang.toUpperCase()}</span>
        <span className="lx-bar" />
      </div>
      <div className="lx-arrow">⇅</div>
      <div className="lx-card lx-msg" style={{ top: 116 }}>
        <span className="lx-lang" style={{ background: "var(--color-brand)" }}>
          NL
        </span>
        <span>Beste klant, graag kom ik…</span>
      </div>
    </>,
    <>
      <div className="lx-card lx-doc" style={{ left: 16 }}>
        Offerte
        <i />
        <i style={{ width: "70%" }} />
        <i />
      </div>
      <div className="lx-ok"><Icon name="check" className="ic" /> Akkoord</div>
      <div className="lx-card lx-doc lx-paid" style={{ right: 16 }}>
        Factuur
        <i />
        <i style={{ width: "70%" }} />
        <span style={{ display: "block", marginTop: 10, color: "var(--color-ok)" }}>€ <Icon name="check" className="ic" /></span>
      </div>
    </>,
    <>
      <div className="lx-hrs">
        {[70, 95, 60, 100, 80].map((h, k) => (
          <span key={k} style={{ height: h, animationDelay: `${k * 0.2}s` }} />
        ))}
      </div>
      <div className="lx-card lx-sum">
        <span className="lx-mut">
          38 {f.hours} · {f.total}
        </span>
        <strong>€ 1 710</strong>
      </div>
    </>,
    <>
      <div className="lx-card lx-pass">
        <b>ZZP-paspoort</b>
        {["KvK", "VCA", "AVB"].map((t, k) => (
          <div key={t} className="lx-row">
            <span>{t}</span>
            <em style={{ animationDelay: `${k * 0.4}s` }}><Icon name="check" className="ic" /> {f.checked}</em>
          </div>
        ))}
        <div className="lx-stars">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="star" className="ic [--icon-accent:#f59e0b]" />)}</div>
      </div>
    </>,
    <>
      <div className="lx-mini">
        <div><Icon name="bell" className="h-8 w-8 text-ink" /></div>
      </div>
      <div className="lx-badge">3</div>
      <div className="lx-card lx-ping">
        <b>+3</b>
        {f.newJobs}
      </div>
      <div className="lx-card lx-tg">
        <b>Telegram</b>
        Haaks · 07:00
      </div>
    </>,
  ];
  return (
    <div className="lx-vis" aria-hidden="true">
      <div className="lx-c">{scenes[n]}</div>
    </div>
  );
}
