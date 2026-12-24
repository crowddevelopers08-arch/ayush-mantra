"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, CONTACT, COPY, TAGLINE, phoneLink, whatsappLink, type Copy, type Lang } from "./copy";
import Image from "next/image";
import { HomeScene, Leaf, Lotus, Mandala, Monogram, SvgDefs, seeded } from "./botanicals";

/** Photos for the four treatment cards, in card order. */
const TREATMENT_PHOTOS = ["/Joint-pain-arthritis.png", "/Spondylosis-neck-back.webp", "/Stroke-rehabilitation.jpg", "/Chronic-pain-management.jpg"];
/** Photos for the three home-care steps; the pinned story cross-fades between them. */
const HOMECARE_PHOTOS = ["/Online-consultation.webp", "/Therapist-home.jpg", "/Regular-doctor-reviews.jpg"];
import { useLandingAnimations } from "./use-landing-animations";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ───────────────────────── text helpers ───────────────────────── */

/** Renders *accent* segments as <em>. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((seg, i) => (i % 2 ? <em key={i}>{seg}</em> : <span key={i}>{seg}</span>))}
    </>
  );
}

/** Splits text into masked words for scroll-driven reveals. */
function Words({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split("*").forEach((seg, si) => {
    seg
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, wi) => {
        out.push(
          <span className={si % 2 ? "w em" : "w"} key={`${si}-${wi}`}>
            <span className="wi">{w}</span>
          </span>,
          " ",
        );
      });
  });
  return <>{out}</>;
}

function Intro({ eye, title, text, center }: { eye?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`intro${center ? " center" : ""}`}>
      {eye && <p className="eyebrow">{eye}</p>}
      <h2>
        <Words text={title} />
      </h2>
      {text && <p className="intro-p">{text}</p>}
    </div>
  );
}

const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const pad = (n: number) => String(n).padStart(2, "0");

/* ───────────────────────── decorative data ───────────────────────── */

type LeafSpec = { kind: "tulsi" | "neem" | "sprig" | "betel"; x: number; y: number; w: number; r: number; fill?: string };

const BACK: LeafSpec[] = [
  { kind: "betel", x: -6, y: 6, w: 300, r: -30, fill: "url(#g-leaf)" },
  { kind: "neem", x: 40, y: -12, w: 200, r: 160, fill: "url(#g-leaf)" },
  { kind: "tulsi", x: 84, y: 58, w: 320, r: 40, fill: "url(#g-leaf)" },
  { kind: "sprig", x: 58, y: 68, w: 240, r: -20, fill: "url(#g-leaf)" },
];
const MID: LeafSpec[] = [
  { kind: "tulsi", x: 6, y: 74, w: 92, r: 20 },
  { kind: "neem", x: 50, y: 10, w: 64, r: -40, fill: "url(#g-gold)" },
  { kind: "betel", x: 92, y: 16, w: 110, r: 60 },
  { kind: "tulsi", x: 30, y: 90, w: 58, r: 120, fill: "url(#g-gold)" },
  { kind: "neem", x: 72, y: 88, w: 80, r: -100 },
  { kind: "sprig", x: 1, y: 30, w: 120, r: 10 },
  { kind: "tulsi", x: 62, y: 4, w: 48, r: 200 },
];
const FRONT: LeafSpec[] = [
  { kind: "tulsi", x: -3, y: 86, w: 170, r: -20 },
  { kind: "neem", x: 95, y: 74, w: 150, r: 30, fill: "url(#g-gold)" },
  { kind: "betel", x: 44, y: 97, w: 130, r: 200 },
];

const rand = seeded(7);
const PARTICLES = Array.from({ length: 42 }, () => ({
  left: Math.round(rand() * 1000) / 10,
  top: Math.round(rand() * 1000) / 10,
  size: 2 + Math.round(rand() * 30) / 10,
  blur: rand() > 0.7,
}));

function Leaves({ list, prefix }: { list: LeafSpec[]; prefix: string }) {
  return (
    <>
      {list.map((l, i) => (
        <div key={`${prefix}${i}`} className="fl" style={{ left: `${l.x}%`, top: `${l.y}%`, width: l.w, transform: `rotate(${l.r}deg)` }}>
          <div className="fl-float">
            <div className="fl-spin">
              <Leaf kind={l.kind} fill={l.fill} />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

/* ───────────────────────── page ───────────────────────── */

export function Landing() {
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useLandingAnimations(root, lang);

  return (
    <div ref={root} className="site" data-lang={lang}>
      <SvgDefs />
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} lang={lang} />
        <Stats t={t} lang={lang} />
        <Treatments t={t} />
        <Why t={t} />
        <HomeCare t={t} />
        <Doctors t={t} />
        <FirstVisit t={t} />
        <Faq t={t} />
        <FinalCta t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

/* ───────────────────────── header ───────────────────────── */

function Header({ t, lang, setLang }: { t: Copy; lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav${open ? " open" : ""}`}>
      <a className="brand" href="#top" aria-label="Ayush Mantra – home" onClick={() => setOpen(false)}>
        <Image className="nav-logo" src="/logos.png" alt="Ayush Mantra" width={200} height={99} priority />
      </a>
      <nav id="site-nav" aria-label="Main">
        {t.nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a className="button gold nav-wa-mobile" href={whatsappLink} onClick={() => setOpen(false)}>
          {t.wa}
        </a>
      </nav>
      <div className="nav-right">
        <div className="lang" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            EN
          </button>
          <button type="button" aria-pressed={lang === "ta"} onClick={() => setLang("ta")} lang="ta">
            தமிழ்
          </button>
        </div>
        <a className="button gold small nav-wa" href={whatsappLink}>
          <WhatsIcon /> {t.wa}
        </a>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section id="top" className="hero" data-theme="green">
      <div className="hero-bg" aria-hidden="true">
        {/* wrap: scroll zoom · photo: pointer parallax + drift · in: intro zoom */}
        <div className="hero-photo-wrap">
          <div className="hero-photo" data-depth="0.12">
            <div className="hero-photo-in" data-intro>
              <Image src="/banners.jpg" alt="" fill preload sizes="100vw" />
            </div>
          </div>
        </div>
        <div className="hero-shade" />
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="rays" />
        <div className="grain" />
      </div>

      <div className="hero-layer depth-back" data-depth="0.25" aria-hidden="true" data-intro>
        <div className="layer-scroll">
          <Leaves list={BACK} prefix="b" />
        </div>
      </div>

      <div className="hero-layer depth-lotus" data-depth="0.45" aria-hidden="true">
        <div className="layer-scroll lotus-scroll">
          <Lotus />
        </div>
      </div>

      <div className="hero-layer depth-mid" data-depth="0.6" aria-hidden="true" data-intro>
        <div className="layer-scroll">
          <Leaves list={MID} prefix="m" />
        </div>
      </div>

      <div className="hero-layer particles" data-depth="0.35" aria-hidden="true" data-intro>
        <div className="layer-scroll">
          {PARTICLES.map((p, i) => (
            <i key={i} className={`particle${p.blur ? " soft" : ""}`} style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }} />
          ))}
        </div>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="badge" data-intro>
            <span className="badge-dot" />
            {t.badge}
          </p>
          <h1>
            {t.h1.map((line) => (
              <span className="line" key={line}>
                <span className="line-inner" data-intro>
                  <Rich text={line} />
                </span>
              </span>
            ))}
          </h1>
          <p className="accent" data-intro lang={t.accent.match(/[\u0B80-\u0BFF]/) ? "ta" : "en"}>
            {t.accent}
          </p>
          <p className="lede" data-intro>
            {t.lede}
          </p>
          <div className="actions">
            <a className="button gold" href="#consult" data-intro>
              {t.cta1} <span aria-hidden="true">↗</span>
            </a>
            <a className="button ghost" href={phoneLink} data-intro>
              {t.cta2} <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="trust">
            {t.checks.map((c) => (
              <li key={c} data-intro>
                <span className="tick" aria-hidden="true">
                  ✦
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-form-wrap">
          <ConsultForm t={t} lang={lang} />
        </div>
      </div>

      <div className="hero-layer depth-front" data-depth="1.1" aria-hidden="true" data-intro>
        <div className="layer-scroll">
          <Leaves list={FRONT} prefix="f" />
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

const FORM_NAME = "Book Your Consultation";

function ConsultForm({ t, lang }: { t: Copy; lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const f = t.form;
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          concern: data.get("treatment"),
          location: data.get("where"),
          formName: data.get("formName"),
          source: "Ayush Mantra Landing Page",
          pageUrl: window.location.href,
          lang,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not saved");
      try {
        sessionStorage.setItem("am-lang", lang);
      } catch {}
      // Deliberate full page load (not client routing): the brief asks for a reload + redirect after a
      // confirmed lead, which also tears down every GSAP/ScrollTrigger instance cleanly.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/thank-you");
    } catch {
      setStatus("error");
    }
  };
  return (
    <form className="consult" id="consult" onSubmit={submit} data-intro aria-busy={status === "sending"}>
      <div className="consult-shine" aria-hidden="true" />
      {/* Identifies this form in the API, the Google Sheet and TeleCRM. */}
      <input type="hidden" name="formName" value={FORM_NAME} />
      <div className="consult-head">
            <h2>{f.title}</h2>
            <span className="offer">{f.offer}</span>
          </div>
          <p className="consult-sub">{f.sub}</p>
          <label>
            <span>{f.name}</span>
            <input name="name" required autoComplete="name" placeholder={f.namePh} />
          </label>
          <label>
            <span>{f.phone}</span>
            <input name="phone" required type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" maxLength={10} placeholder={f.phonePh} />
          </label>
          <label>
            <span>{f.treat}</span>
            <select name="treatment" required defaultValue="">
              <option value="" disabled>
                {f.treatPh}
              </option>
              {f.treatOpts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{f.visit}</span>
            <select name="where" defaultValue={f.visitOpts[0]}>
              {f.visitOpts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <button className="button gold block" type="submit" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <span className="spinner" aria-hidden="true" /> {f.sending}
              </>
            ) : (
              <>
                {f.submit} <span aria-hidden="true">↗</span>
              </>
            )}
          </button>
          <p className="form-error" role="alert">
            {status === "error" ? f.error : ""}
          </p>
          <small className="privacy">
            {f.privacy}{" "}
            <a href="/privacy-policy">{f.privacyLink}</a>
          </small>
    </form>
  );
}

/* ───────────────────────── stats ───────────────────────── */

/** Gold line icons for the four stats; paths use pathLength=1 so GSAP can "draw" them. */
function StatIcon({ index }: { index: number }) {
  const p = { pathLength: 1, className: "draw" } as const;
  return (
    <svg viewBox="0 0 48 48" className="stat-icon">
      {index === 0 && (
        <>
          <circle {...p} cx="18" cy="16" r="6" />
          <path {...p} d="M6 38c0-7 5.4-12 12-12s12 5 12 12" />
          <circle {...p} cx="33" cy="18" r="4.5" />
          <path {...p} d="M30 27.5c1-.3 2-.5 3-.5 5 0 9 4 9 10" />
        </>
      )}
      {index === 1 && (
        <>
          <path {...p} d="M14 7v12a8 8 0 0 0 16 0V7" />
          <path {...p} d="M22 27v5a8 8 0 0 0 16 0v-4" />
          <circle {...p} cx="38" cy="24" r="4" />
          <path {...p} d="M11 7h6M27 7h6" />
        </>
      )}
      {index === 2 && (
        <>
          <path {...p} d="M24 6C30 15 35 21 35 28a11 11 0 0 1-22 0c0-7 5-13 11-22Z" />
          <path {...p} d="M19 29a5 5 0 0 0 5 5" />
          <path {...p} d="M8 42h32" />
        </>
      )}
      {index === 3 && (
        <>
          <path {...p} d="M6 23 24 8l18 15" />
          <path {...p} d="M11 19v21h26V19" />
          <path {...p} d="M19 40V30h10v10" />
          <path {...p} d="M30 14c3-4 8-4 10-3-1 4-5 6-9 5" />
        </>
      )}
    </svg>
  );
}

function Stats({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section className="stats" data-theme="cream" aria-label="Ayush Mantra in numbers">
      <div className="stats-panel">
        <div className="stats-deco" aria-hidden="true">
          <Mandala className="stats-mandala" />
          <Leaf kind="sprig" fill="url(#g-gold)" className="stats-sprig" />
        </div>
        <div className="stats-grid">
          {t.stats.map((s, i) => (
            <div className="stat" key={i}>
              {i > 0 && <span className="stat-divider" aria-hidden="true" />}
              <div className="stat-medal" aria-hidden="true">
                <span className="stat-ring" />
                <StatIcon index={i} />
              </div>
              <strong key={lang} className={s.value.length > 9 ? "long" : undefined}>
                {s.count ? (
                  <>
                    <span className="count" data-to={s.count}>
                      {fmt(s.count)}
                    </span>
                    {s.suffix}
                  </>
                ) : (
                  <Rich text={s.value.replace("+", "*+*").replace(":", "*:*")} />
                )}
              </strong>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── treatments ───────────────────────── */

function Treatments({ t }: { t: Copy }) {
  return (
    <section id="treatments" className="treatments" data-theme="green">
      <div className="tr-track">
        <div className="tr-intro">
          <Intro eye={t.tr.eye} title={t.tr.h2} text={t.tr.p} />
          <div className="tr-hint" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        {t.tr.cards.map((c, i) => (
          <article className="tr-card" key={i}>
            <div className="tr-card-in">
              <div className="tr-art">
                <div className="tr-art-inner">
                  <Image src={TREATMENT_PHOTOS[i]} alt="" fill sizes="(min-width: 900px) 32vw, 82vw" />
                </div>
                <div className="tr-art-shade" aria-hidden="true" />
                <span className="tr-num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
              </div>
              <div className="tr-body">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <a className="link" href={c.href}>
                  {c.cta}
                </a>
              </div>
            </div>
          </article>
        ))}
        <div className="tr-end" aria-hidden="true" />
      </div>
      <div className="tr-progress" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

/* ───────────────────────── why ───────────────────────── */

function Why({ t }: { t: Copy }) {
  return (
    <section className="why" data-theme="cream">
      <div className="why-deco" aria-hidden="true">
        <Leaf kind="betel" fill="url(#g-sage)" className="wd wd-1" />
        <Leaf kind="sprig" fill="url(#g-gold)" className="wd wd-2" />
        <Mandala className="wd wd-3" />
      </div>
      <div className="container">
        <Intro eye={t.why.eye} title={t.why.h2} text={t.why.p} />
        <div className="why-grid">
          {t.why.items.map((w, i) => (
            <div className="why-col" key={i}>
              <article className="why-card">
                <div className="why-inner tilt">
                  <span className="why-n">{pad(i + 1)}</span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                  <span className="tilt-glow" aria-hidden="true" />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── home care ───────────────────────── */

function HomeCare({ t }: { t: Copy }) {
  return (
    <section id="home-care" className="hc" data-theme="green">
      <div className="hc-grid">
        <div className="hc-visual">
          <HomeScene photos={HOMECARE_PHOTOS} />
          <div className="hc-count" aria-hidden="true">
            <div className="hc-count-track">
              {t.hc.steps.map((_, i) => (
                <span key={i}>{pad(i + 1)}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="hc-copy">
          <Intro eye={t.hc.eye} title={t.hc.h2} text={t.hc.p} />
          <div className="hc-steps-wrap">
            <div className="hc-progress" aria-hidden="true">
              <span />
            </div>
            <ol className="hc-steps">
              {t.hc.steps.map((s, i) => (
                <li className="hc-step" key={i}>
                  <b>{pad(i + 1)}</b>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="hc-cta">
            <a className="button gold" href={whatsappLink}>
              <WhatsIcon /> {t.hc.cta}
            </a>
            <small>{t.hc.area}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── doctors ───────────────────────── */

function Doctors({ t }: { t: Copy }) {
  return (
    <section id="doctors" className="doctors" data-theme="cream">
      <div className="container">
        <Intro eye={t.dr.eye} title={t.dr.h2} />
        <div className="doc-grid">
          {t.dr.list.map((d) => (
            <article className="doc" key={d.name}>
              <div className="doc-in tilt">
                <div className="doc-photo">
                  <div className="doc-zoom">
                    <Monogram initials={d.initials} />
                  </div>
                </div>
                <div className="doc-meta">
                  <h3>{d.name}</h3>
                  <p>{d.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── first visit ───────────────────────── */

function FirstVisit({ t }: { t: Copy }) {
  return (
    <section className="visit" data-theme="green">
      <div className="section-photo" aria-hidden="true">
        <div className="section-photo-in">
          <Image src="/images/herbal-water.jpg" alt="" fill sizes="100vw" />
        </div>
      </div>
      <Mandala className="visit-mandala" />
      <div className="container">
        <Intro title={t.fv.h2} center />
        <div className="vt">
          <div className="vt-line" aria-hidden="true">
            <span className="vt-fill" />
          </div>
          <ol>
            {t.fv.steps.map((s) => (
              <li className="vt-step" key={s.n}>
                <span className="vt-dot" aria-hidden="true" />
                <small>{s.n}</small>
                <h3>{s.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── faq ───────────────────────── */

function Faq({ t }: { t: Copy }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="faq" data-theme="cream">
      <div className="container narrow">
        <Intro title={t.faq.h2} center />
        <div className="accordion">
          {t.faq.items.map((item, i) => (
            <FaqItem key={i} index={i} q={item.q} a={item.a} open={open === i} toggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ index, q, a, open, toggle }: { index: number; q: string; a: string; open: boolean; toggle: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useIso(() => {
    const el = panel.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { height: open ? "auto" : 0 });
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(el, {
      height: open ? "auto" : 0,
      duration: reduce ? 0 : 0.6,
      ease: "power3.inOut",
      overwrite: true,
      onComplete: () => ScrollTrigger.refresh(),
    });
    gsap.to(el.firstElementChild, { opacity: open ? 1 : 0, y: open ? 0 : -10, duration: reduce ? 0 : 0.45, delay: open ? 0.15 : 0 });
  }, [open]);
  const id = `faq-${index}`;
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} id={`${id}-q`} onClick={toggle}>
          <span className="faq-n">{pad(index + 1)}</span>
          <span className="faq-q">{q}</span>
          <span className="faq-icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-a" id={id} role="region" aria-labelledby={`${id}-q`} ref={panel} style={{ height: index === 0 ? "auto" : 0 }}>
        <p>{a}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── final cta ───────────────────────── */

function FinalCta({ t }: { t: Copy }) {
  return (
    <section className="final" data-theme="green">
      <div className="final-bg" aria-hidden="true">
        <div className="section-photo">
          <div className="section-photo-in">
            <Image src="/images/herbs-mortar.jpg" alt="" fill sizes="100vw" />
          </div>
        </div>
        <div className="final-glow" />
        <div className="final-mandala">
          <Mandala />
        </div>
        <Leaves
          prefix="e"
          list={[
            { kind: "tulsi", x: 6, y: 18, w: 110, r: -30 },
            { kind: "sprig", x: 86, y: 12, w: 130, r: 20, fill: "url(#g-gold)" },
            { kind: "neem", x: 12, y: 72, w: 90, r: 140, fill: "url(#g-gold)" },
            { kind: "betel", x: 82, y: 66, w: 120, r: -120 },
          ]}
        />
      </div>
      <div className="container final-in">
        <h2>
          <Words text={t.end.h2} />
        </h2>
        <p>{t.end.p}</p>
        <div className="actions center">
          <a className="button gold" href="#consult">
            {t.end.cta1} <span aria-hidden="true">↗</span>
          </a>
          <a className="button ghost" href={whatsappLink}>
            <WhatsIcon /> {t.end.cta2}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── footer ───────────────────────── */

function Footer({ t }: { t: Copy }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="logo-chip">
            <Image src="/logos.png" alt="Ayush Mantra – Ayurvedic Clinic and Wellness Centre" width={200} height={99} />
          </span>
          <p className="footer-tagline">{TAGLINE}</p>
          <p className="footer-type">
            {t.ft.type} · {t.ft.location}
          </p>
        </div>
        <div className="footer-branches">
          {BRANCHES.map((b) => (
            <div key={b.name}>
              <h4>
                {t.ft.visit} · {b.name}
              </h4>
              <address>{b.address}</address>
            </div>
          ))}
        </div>
        <dl className="footer-info">
          <div>
            <dt>{t.ft.call}</dt>
            <dd>
              <a href={phoneLink}>{CONTACT.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>{t.ft.email}</dt>
            <dd>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </dd>
          </div>
        </dl>
      </div>
      <div className="footer-bottom">
        <p className="footer-note">{t.ft.note}</p>
        <a href="/privacy-policy">{t.ft.privacy}</a>
      </div>
    </footer>
  );
}
