"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const THEMES = {
  green: { "--bg": "#0B2D23", "--fg": "#F3EFDF", "--muted": "rgba(243,239,223,0.74)", "--accent": "#D9B653", "--line": "rgba(217,182,83,0.28)" },
  cream: { "--bg": "#F3EFDF", "--fg": "#0B2D23", "--muted": "rgba(11,45,35,0.74)", "--accent": "#8F6E1E", "--line": "rgba(11,45,35,0.16)" },
} as const;

type Cleanup = () => void;
const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const R = gsap.utils.random;

/** Scroll-scrubbed reveal for an `.intro` block (eyebrow, masked words, paragraph). */
function revealIntro(intro: Element | null | undefined, start = "top 85%", end = "top 40%") {
  if (!intro) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: intro, start, end, scrub: 1 } });
  const eye = intro.querySelector(".eyebrow");
  if (eye) tl.fromTo(eye, { opacity: 0, y: 16, letterSpacing: "0.6em" }, { opacity: 1, y: 0, letterSpacing: "0.28em", ease: "power2.out" }, 0);
  tl.fromTo(intro.querySelectorAll(".wi"), { yPercent: 115, rotate: 5 }, { yPercent: 0, rotate: 0, stagger: 0.05, ease: "power2.out" }, 0);
  const p = intro.querySelector(".intro-p");
  if (p) tl.fromTo(p, { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "power2.out" }, 0.3);
}

/** Pointer-driven 3D tilt on fine pointers. */
function tilt(els: Element[], cleanups: Cleanup[], max = 9) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  els.forEach((node) => {
    const el = node as HTMLElement;
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * max);
      rx(-py * max);
      el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    });
  });
}

/** Continuous floating for a group of `.fl` leaves; returns a timeline. */
function floatLeaves(scope: Element, tl: gsap.core.Timeline) {
  scope.querySelectorAll(".fl-float").forEach((el, i) => {
    tl.to(el, { y: R(-38, 38), x: R(-26, 26), rotation: R(-20, 20), duration: R(4, 7.5), ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
    const spin = el.querySelector(".fl-spin");
    if (!spin) return;
    if (i % 2 === 0) tl.to(spin, { rotationY: 360, duration: R(9, 16), ease: "none", repeat: -1 }, 0);
    else tl.fromTo(spin, { rotationY: -50, rotationX: 10 }, { rotationY: 50, rotationX: -20, duration: R(5, 8), ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
  });
  return tl;
}

/** Pause an ambient timeline whenever its section is off-screen. */
function playInView(trigger: Element, tl: gsap.core.Timeline) {
  ScrollTrigger.create({ trigger, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
}

/* ───────────────────────── sections ───────────────────────── */

function hero(root: HTMLElement, desktop: boolean, cleanups: Cleanup[]) {
  const hero = root.querySelector<HTMLElement>(".hero");
  if (!hero) return;
  const q = gsap.utils.selector(hero);

  // 1. Intro timeline
  const intro = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 });
  intro
    .fromTo(q(".hero-photo-in"), { scale: 1.35, opacity: 0 }, { scale: 1.08, opacity: 1, duration: 2.8, ease: "expo.out" }, 0)
    .fromTo(q(".lotus"), { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 2.6, ease: "expo.out" }, 0)
    .fromTo(q(".hero-layer[data-intro]"), { opacity: 0 }, { opacity: 1, duration: 2, stagger: 0.15 }, 0.1)
    .fromTo(q(".badge"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.25)
    .fromTo(q(".line-inner"), { opacity: 0, yPercent: 110, rotate: 3 }, { opacity: 1, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.13 }, 0.4)
    .fromTo(q(".accent, .lede"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.9)
    .fromTo(q(".actions > *"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.15)
    .fromTo(q(".trust li"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.08 }, 1.3)
    .fromTo(q(".consult"), { opacity: 0, x: 70, rotationY: -22, transformPerspective: 1400 }, { opacity: 1, x: 0, rotationY: 0, duration: 1.6, ease: "expo.out" }, 0.5);

  // 2. Continuous ambient timeline
  const ambient = gsap.timeline();
  floatLeaves(hero, ambient);
  ambient
    .to(q(".lotus-outer"), { rotationZ: 360, duration: 60, ease: "none", repeat: -1 }, 0)
    .to(q(".lotus-inner"), { rotationZ: -360, duration: 42, ease: "none", repeat: -1 }, 0)
    .fromTo(q(".lotus-tilt"), { rotationX: 56, rotationY: -12 }, { rotationX: 66, rotationY: 12, duration: 7, ease: "sine.inOut", repeat: -1, yoyo: true }, 0)
    .to(q(".glow-a"), { xPercent: 18, yPercent: -12, scale: 1.18, duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true }, 0)
    .to(q(".glow-b"), { xPercent: -14, yPercent: 10, scale: 0.86, duration: 11, ease: "sine.inOut", repeat: -1, yoyo: true }, 0)
    .to(q(".rays"), { rotation: 360, duration: 160, ease: "none", repeat: -1 }, 0)
    // slow Ken Burns drift on the banner photo (on the outer wrapper so it doesn't fight the intro zoom)
    .fromTo(q(".hero-photo"), { xPercent: -1.5, yPercent: 0 }, { xPercent: 1.5, yPercent: -1.5, duration: 14, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
  q(".particle").forEach((p) => {
    ambient.to(p, { y: -R(60, 170), x: R(-36, 36), opacity: R(0.15, 0.95), scale: R(0.6, 1.4), duration: R(4, 9), ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
  });
  playInView(hero, ambient);

  // 3. Pointer parallax across depth layers
  if (desktop && window.matchMedia("(pointer: fine)").matches) {
    const layers = q("[data-depth]").map((el) => ({
      x: gsap.quickTo(el, "x", { duration: 1.4, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 1.4, ease: "power3" }),
      d: Number((el as HTMLElement).dataset.depth) || 0.5,
    }));
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => {
        l.x(nx * -70 * l.d);
        l.y(ny * -46 * l.d);
      });
    };
    hero.addEventListener("pointermove", move);
    cleanups.push(() => hero.removeEventListener("pointermove", move));
  }

  // 4. Scroll-controlled hero transformation
  const st = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1 } });
  st.fromTo(hero, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: desktop ? "inset(0% 3% 9% 3% round 56px)" : "inset(0% 2% 4% 2% round 28px)", duration: 1 }, 0)
    .to(q(".depth-back .layer-scroll"), { yPercent: 14, duration: 1 }, 0)
    .to(q(".depth-mid .layer-scroll"), { yPercent: -22, duration: 1 }, 0)
    .to(q(".particles .layer-scroll"), { yPercent: -34, duration: 1 }, 0)
    .to(q(".depth-front .layer-scroll"), { yPercent: -70, duration: 1 }, 0)
    .to(q(".lotus-scroll"), { scale: 1.7, rotation: 50, opacity: 0.25, duration: 1 }, 0)
    .to(q(".hero-bg"), { opacity: 0.55, duration: 1 }, 0)
    .to(q(".hero-photo-wrap"), { yPercent: 18, scale: 1.18, duration: 1 }, 0)
    .to(q(".scroll-cue"), { opacity: 0, duration: 0.15 }, 0);
  if (desktop) {
    st.to(q(".hero-copy"), { yPercent: -22, duration: 1 }, 0)
      .to(q(".hero-copy"), { opacity: 0, filter: "blur(6px)", duration: 0.55 }, 0.45)
      .to(q(".hero-form-wrap"), { y: -110, rotationX: 14, scale: 0.92, transformPerspective: 1200, duration: 1 }, 0)
      .to(q(".hero-form-wrap"), { opacity: 0, duration: 0.5 }, 0.5);
  }
}

function stats(root: HTMLElement) {
  const sec = root.querySelector(".stats");
  if (!sec) return;
  const tl = gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: sec, start: "top 90%", end: "top 25%", scrub: 1 } });
  // panel unfolds from a narrow gold-framed slit, with a slight 3D tilt
  tl.fromTo(sec.querySelector(".stats-panel"), { clipPath: "inset(18% 10% 18% 10% round 36px)", rotationX: 18, y: 60, transformPerspective: 1400 }, { clipPath: "inset(0% 0% 0% 0% round 36px)", rotationX: 0, y: 0, duration: 1 }, 0)
    .fromTo(sec.querySelector(".stats-mandala"), { rotation: -90, scale: 0.6, opacity: 0 }, { rotation: 0, scale: 1, opacity: 0.22, duration: 1.4 }, 0)
    .fromTo(sec.querySelectorAll(".stat-divider"), { scaleY: 0 }, { scaleY: 1, stagger: 0.12, duration: 0.6 }, 0.4)
    .fromTo(sec.querySelectorAll(".stat-medal"), { scale: 0.3, rotation: -120, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, stagger: 0.15, duration: 0.7, ease: "back.out(1.6)" }, 0.35)
    .fromTo(sec.querySelectorAll(".stat-icon .draw"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.05, duration: 0.6, ease: "none" }, 0.55)
    .fromTo(sec.querySelectorAll(".stat strong"), { yPercent: 60, opacity: 0, filter: "blur(8px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.15, duration: 0.7 }, 0.5)
    .fromTo(sec.querySelectorAll(".stat-label"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.6 }, 0.7);
  sec.querySelectorAll<HTMLElement>(".count").forEach((el) => {
    const to = Number(el.dataset.to);
    const o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: to, duration: 1, ease: "power1.out", onUpdate: () => (el.textContent = fmt(Math.round(o.v))) }, 0.5);
  });
  // drifting parallax on the decorative mandala/sprig after reveal
  gsap.fromTo(sec.querySelector(".stats-sprig"), { yPercent: 30, rotation: 10 }, { yPercent: -30, rotation: 40, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 } });
}

function treatments(root: HTMLElement, cleanups: Cleanup[]) {
  const sec = root.querySelector<HTMLElement>(".treatments");
  const track = sec?.querySelector<HTMLElement>(".tr-track");
  if (!sec || !track) return;
  sec.classList.add("is-pinned");
  cleanups.push(() => sec.classList.remove("is-pinned"));

  revealIntro(sec.querySelector(".intro"), "top 80%", "top 15%");

  const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
  const length = () => `+=${Math.round(dist() * 1.6)}`; // scroll a little further than we travel, for a calmer pace
  const move = gsap.to(track, {
    x: () => -dist(),
    ease: "none",
    scrollTrigger: { trigger: sec, start: "top top", end: length, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
  });
  gsap.fromTo(sec.querySelector(".tr-progress span"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: length, scrub: 1, invalidateOnRefresh: true } });

  sec.querySelectorAll(".tr-card").forEach((card) => {
    const inner = card.querySelector(".tr-card-in");
    const art = card.querySelector(".tr-art-inner");
    const body = card.querySelectorAll(".tr-body > *");
    const ca = { containerAnimation: move, trigger: card, scrub: true };
    gsap.fromTo(inner, { rotationY: -32, z: -160, opacity: 0.25, transformOrigin: "left center" }, { rotationY: 0, z: 0, opacity: 1, ease: "power1.out", scrollTrigger: { ...ca, start: "left 105%", end: "left 50%" } });
    gsap.fromTo(art, { scale: 1.45 }, { scale: 1, ease: "none", scrollTrigger: { ...ca, start: "left right", end: "right left" } });
    gsap.fromTo(body, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, ease: "power2.out", scrollTrigger: { ...ca, start: "left 90%", end: "left 55%" } });
    gsap.fromTo(card.querySelector(".tr-num"), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { ...ca, start: "left 85%", end: "left 60%" } });
  });
}

function why(root: HTMLElement, desktop: boolean, cleanups: Cleanup[]) {
  const sec = root.querySelector(".why");
  if (!sec) return;
  revealIntro(sec.querySelector(".intro"));
  const cards = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll(".why-card"));
  const from = { y: 170, z: -220, rotationX: -55, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 100%" };
  const to = { y: 0, z: 0, rotationX: 0, opacity: 1, ease: "power2.out" };
  if (desktop) {
    gsap.timeline({ scrollTrigger: { trigger: sec.querySelector(".why-grid"), start: "top 92%", end: "top 30%", scrub: 1 } }).fromTo(cards, from, { ...to, stagger: 0.22 });
    sec.querySelectorAll(".why-col").forEach((col, i) => {
      gsap.fromTo(col, { y: i % 2 ? 70 : -10 }, { y: i % 2 ? -50 : 30, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
  } else {
    cards.forEach((c) => gsap.fromTo(c, { ...from, y: 100, z: -100 }, { ...to, scrollTrigger: { trigger: c, start: "top 95%", end: "top 60%", scrub: 1 } }));
  }
  const deco = { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 };
  gsap.fromTo(sec.querySelector(".wd-1"), { yPercent: 30, rotation: -20 }, { yPercent: -50, rotation: 25, ease: "none", scrollTrigger: deco });
  gsap.fromTo(sec.querySelector(".wd-2"), { yPercent: -10, rotation: 10 }, { yPercent: 60, rotation: -15, ease: "none", scrollTrigger: deco });
  gsap.fromTo(sec.querySelector(".wd-3"), { rotation: 0, scale: 0.8 }, { rotation: 120, scale: 1.1, ease: "none", scrollTrigger: deco });
  tilt(gsap.utils.toArray(sec.querySelectorAll(".why-inner")), cleanups, 12);
}

function homeCare(root: HTMLElement, desktop: boolean, cleanups: Cleanup[]) {
  const sec = root.querySelector<HTMLElement>(".hc");
  if (!sec) return;
  const steps = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll(".hc-step"));
  const layers = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll(".scene-layer"));
  const scene = sec.querySelector(".scene");
  const track = sec.querySelector(".hc-count-track");
  const photos = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll(".scene-photo"));

  if (desktop) {
    sec.classList.add("is-pinned");
    cleanups.push(() => sec.classList.remove("is-pinned"));
    revealIntro(sec.querySelector(".intro"), "top 75%", "top 10%");
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: sec, start: "top top", end: "+=260%", pin: true, scrub: 1, anticipatePin: 1 } });
    tl.fromTo(sec.querySelector(".hc-visual"), { clipPath: "inset(10% 12% 10% 12% round 320px 320px 28px 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 320px 320px 28px 28px)", duration: 1 }, 0)
      .fromTo(scene, { scale: 1.3 }, { scale: 1.05, duration: 1 }, 0)
      .fromTo(steps, { opacity: 0.22, x: 24 }, { opacity: (i) => (i === 0 ? 1 : 0.22), x: 0, duration: 0.6, stagger: 0.08 }, 0.2)
      .fromTo(steps[0].querySelector("b"), { scale: 1, color: "rgba(243,239,223,.4)" }, { scale: 1.12, color: "#D9B653", duration: 0.4 }, 0.4);
    steps.forEach((step, i) => {
      if (i === 0) return;
      const at = 0.4 + i * 1.3;
      tl.to(steps[i - 1], { opacity: 0.22, duration: 0.5 }, at)
        .to(steps[i - 1].querySelector("b"), { scale: 1, color: "rgba(243,239,223,.4)", duration: 0.4 }, at)
        .to(step, { opacity: 1, duration: 0.5 }, at)
        .fromTo(step.querySelector("b"), { scale: 1, color: "rgba(243,239,223,.4)" }, { scale: 1.12, color: "#D9B653", duration: 0.4 }, at)
        .to(track, { yPercent: (-100 / steps.length) * i, duration: 0.7, ease: "expo.inOut" }, at)
        .to(scene, { scale: 1.05 + i * 0.05, duration: 1.1 }, at);
      // cross-fade to this step's photo (previous zooms out as the new one settles in)
      if (photos[i]) {
        tl.to(photos[i - 1], { opacity: 0, scale: 1.12, duration: 0.8 }, at).fromTo(photos[i], { opacity: 0, scale: 1.18 }, { opacity: 1, scale: 1, duration: 0.8 }, at);
      }
      layers.forEach((l, li) => tl.to(l, { yPercent: -li * 2.6 * i, xPercent: (li % 2 ? 1 : -1) * li * 1.2 * i, duration: 1.1 }, at));
    });
    tl.to({}, { duration: 0.5 });
    tl.fromTo(sec.querySelector(".hc-progress span"), { scaleY: 0 }, { scaleY: 1, ease: "none", duration: tl.duration() - 0.2 }, 0.2);
    tl.fromTo(sec.querySelector(".hc-cta"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5);
  } else {
    revealIntro(sec.querySelector(".intro"));
    const pass = { trigger: sec.querySelector(".hc-visual"), start: "top bottom", end: "bottom top", scrub: 1 };
    gsap.fromTo(scene, { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: pass });
    layers.forEach((l, i) => gsap.fromTo(l, { yPercent: i * 4 }, { yPercent: -i * 4, ease: "none", scrollTrigger: pass }));
    // cycle the step photos while the visual passes through the viewport
    if (photos.length > 1) {
      const cyc = gsap.timeline({ scrollTrigger: { trigger: sec.querySelector(".hc-visual"), start: "top 60%", end: "bottom 30%", scrub: 1 } });
      photos.forEach((p, i) => {
        if (i === 0) return;
        cyc.to(photos[i - 1], { opacity: 0, duration: 1 }, i).fromTo(p, { opacity: 0 }, { opacity: 1, duration: 1 }, i);
      });
    }
    steps.forEach((s) => {
      gsap.timeline({ scrollTrigger: { trigger: s, start: "top 88%", end: "top 58%", scrub: 1 } })
        .fromTo(s, { opacity: 0.15, x: 30 }, { opacity: 1, x: 0 }, 0)
        .fromTo(s.querySelector("b"), { scale: 0.6, color: "rgba(243,239,223,.4)" }, { scale: 1, color: "#D9B653" }, 0);
    });
    gsap.fromTo(sec.querySelector(".hc-progress span"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: sec.querySelector(".hc-steps"), start: "top 80%", end: "bottom 60%", scrub: 1 } });
  }
}

function doctors(root: HTMLElement, desktop: boolean, cleanups: Cleanup[]) {
  const sec = root.querySelector(".doctors");
  if (!sec) return;
  revealIntro(sec.querySelector(".intro"));
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec.querySelector(".doc-grid"), start: "top 90%", end: desktop ? "top 25%" : "bottom 75%", scrub: 1 } });
  sec.querySelectorAll(".doc").forEach((card, i) => {
    tl.fromTo(card.querySelector(".doc-photo"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, i * 0.25)
      .fromTo(card.querySelectorAll(".doc-meta > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 }, i * 0.25 + 0.55);
    gsap.fromTo(card.querySelector(".doc-zoom"), { scale: 1.5 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
  });
  tilt(gsap.utils.toArray(sec.querySelectorAll(".doc-in")), cleanups, 10);
}

function firstVisit(root: HTMLElement, desktop: boolean) {
  const sec = root.querySelector<HTMLElement>(".visit");
  if (!sec) return;
  revealIntro(sec.querySelector(".intro"), "top 80%", "top 20%");
  const steps = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll(".vt-step"));
  const fill = sec.querySelector(".vt-fill");
  gsap.fromTo(sec.querySelector(".visit-mandala"), { rotation: -40, scale: 0.8 }, { rotation: 80, scale: 1.15, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 } });

  const dotOn = { scale: 1, backgroundColor: "#D9B653", boxShadow: "0 0 0 8px rgba(217,182,83,.18)" };
  const dotOff = { scale: 0.5, backgroundColor: "rgba(217,182,83,0)", boxShadow: "0 0 0 0px rgba(217,182,83,0)" };
  if (desktop) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top top", end: "+=160%", pin: true, scrub: 1, anticipatePin: 1 } });
    tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 3 }, 0.3);
    steps.forEach((s, i) => {
      const at = 0.3 + i;
      tl.fromTo(s.querySelector(".vt-dot"), dotOff, { ...dotOn, duration: 0.3 }, at).fromTo(s.querySelectorAll("small, h3"), { y: 46, opacity: 0.12 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" }, at);
    });
    tl.to({}, { duration: 0.5 });
  } else {
    gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: sec.querySelector(".vt"), start: "top 70%", end: "bottom 55%", scrub: 1 } });
    steps.forEach((s) => {
      gsap.timeline({ scrollTrigger: { trigger: s, start: "top 80%", end: "top 55%", scrub: 1 } })
        .fromTo(s.querySelector(".vt-dot"), dotOff, dotOn, 0)
        .fromTo(s.querySelectorAll("small, h3"), { x: 30, opacity: 0.12 }, { x: 0, opacity: 1, stagger: 0.1 }, 0);
    });
  }
}

function faq(root: HTMLElement) {
  const sec = root.querySelector(".faq");
  if (!sec) return;
  revealIntro(sec.querySelector(".intro"));
  gsap.fromTo(sec.querySelectorAll(".faq-item"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: sec.querySelector(".accordion"), start: "top 90%", end: "top 50%", scrub: 1 } });
}

function finale(root: HTMLElement) {
  const sec = root.querySelector<HTMLElement>(".final");
  if (!sec) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top 80%", end: "top 20%", scrub: 1 } });
  tl.fromTo(sec.querySelectorAll(".wi"), { yPercent: 115, rotate: 5 }, { yPercent: 0, rotate: 0, stagger: 0.05, ease: "power2.out" }, 0)
    .fromTo(sec.querySelectorAll(".final-in > p, .final-in .actions > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 }, 0.35);
  const pass = { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 };
  gsap.fromTo(sec.querySelector(".final-mandala"), { rotation: -60, scale: 0.7 }, { rotation: 60, scale: 1.2, ease: "none", scrollTrigger: pass });
  gsap.fromTo(sec.querySelector(".final-glow"), { scale: 0.5, opacity: 0.2 }, { scale: 1.25, opacity: 1, ease: "none", scrollTrigger: pass });
  const ambient = floatLeaves(sec, gsap.timeline());
  ambient.to(sec.querySelector(".final-mandala svg"), { rotation: 360, duration: 120, ease: "none", repeat: -1 }, 0);
  playInView(sec, ambient);
}

/** Parallax + zoom on full-bleed section background photos. */
function sectionPhotos(root: HTMLElement) {
  root.querySelectorAll(".section-photo-in").forEach((img) => {
    const sec = img.closest("section");
    gsap.fromTo(img, { yPercent: -12, scale: 1.25 }, { yPercent: 12, scale: 1.05, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 1 } });
  });
}

/** Section-driven green ⇄ cream colour transitions on <main>. */
function backgrounds(root: HTMLElement, reduce: boolean) {
  const main = root.querySelector("main");
  if (!main) return;
  // Not `main > …`: pinned sections are wrapped in a .pin-spacer.
  root.querySelectorAll<HTMLElement>("main section[data-theme]").forEach((sec) => {
    const theme = THEMES[sec.dataset.theme as keyof typeof THEMES];
    const spacer = sec.parentElement?.classList.contains("pin-spacer") ? sec.parentElement : sec;
    ScrollTrigger.create({
      trigger: spacer,
      start: "top 50%",
      end: "bottom 50%",
      onToggle: (s) => {
        if (s.isActive) gsap.to(main, { ...theme, duration: reduce ? 0 : 0.8, ease: "power2.out", overwrite: "auto" });
      },
    });
  });
}

function headerState(root: HTMLElement) {
  const header = root.querySelector(".nav");
  if (!header) return;
  const set = (y: number) => header.classList.toggle("solid", y > 80);
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => set(s.scroll()), onRefresh: (s) => set(s.scroll()) });
}

/* ───────────────────────── hook ───────────────────────── */

export function useLandingAnimations(rootRef: RefObject<HTMLElement | null>, lang: string) {
  // One-time global setup: refresh after fonts / images load.
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    const imgs = Array.from(document.images).filter((i) => !i.complete);
    imgs.forEach((i) => i.addEventListener("load", refresh, { once: true }));
    return () => {
      window.removeEventListener("load", refresh);
      imgs.forEach((i) => i.removeEventListener("load", refresh));
    };
  }, []);

  // All scroll/ambient animations. Rebuilt (reverted first) when language changes.
  useIso(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 900px)", mobile: "(max-width: 899.98px)", reduce: "(prefers-reduced-motion: reduce)" },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions as Record<string, boolean>;
        const cleanups: Cleanup[] = [];
        headerState(root);
        if (!reduce) {
          hero(root, desktop, cleanups);
          stats(root);
          treatments(root, cleanups);
          why(root, desktop, cleanups);
          homeCare(root, desktop, cleanups);
          doctors(root, desktop, cleanups);
          firstVisit(root, desktop);
          faq(root);
          finale(root);
          sectionPhotos(root);
        }
        backgrounds(root, reduce);
        return () => cleanups.forEach((fn) => fn());
      },
      root,
    );

    // Smooth in-page navigation that respects pinned sections.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !el) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isForm = id === "consult";
      const desktop = window.innerWidth >= 900;
      let y: number | Element = 0;
      if (el && !(isForm && desktop)) y = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
      gsap.to(window, {
        duration: reduce ? 0 : 1.3,
        ease: "power3.inOut",
        scrollTo: { y, offsetY: isForm && !desktop ? 90 : 0, autoKill: true },
        onComplete: () => {
          if (isForm) document.querySelector<HTMLInputElement>("#consult input")?.focus({ preventScroll: true });
        },
      });
    };
    root.addEventListener("click", onClick);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("click", onClick);
      mm.revert();
    };
  }, [lang]);
}
