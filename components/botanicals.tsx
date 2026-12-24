/* Decorative botanical SVG artwork. Everything here is aria-hidden. */
import type { CSSProperties } from "react";
import Image from "next/image";

/** Shared gradients — rendered once (not display:none so url(#id) resolves). */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2DC92" />
          <stop offset=".55" stopColor="#D9B653" />
          <stop offset="1" stopColor="#9C7C2A" />
        </linearGradient>
        <linearGradient id="g-sage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9CFA8" />
          <stop offset="1" stopColor="#6F7A4F" />
        </linearGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3F7A5E" />
          <stop offset="1" stopColor="#123E30" />
        </linearGradient>
        <radialGradient id="g-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#F6E3A1" stopOpacity=".95" />
          <stop offset=".5" stopColor="#D9B653" stopOpacity=".45" />
          <stop offset="1" stopColor="#D9B653" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-drop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2DC92" />
          <stop offset="1" stopColor="#B8902F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type LeafKind = "tulsi" | "neem" | "sprig" | "betel";

/** A single leaf drawn in a 100×160 box. */
export function Leaf({ kind = "tulsi", fill = "url(#g-sage)", vein = "rgba(11,45,35,.45)", className, style }: { kind?: LeafKind; fill?: string; vein?: string; className?: string; style?: CSSProperties }) {
  if (kind === "sprig") {
    return (
      <svg viewBox="0 0 120 200" className={className} style={style} aria-hidden="true">
        <path d="M60 196 C58 140 62 80 60 8" stroke={fill} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 170 - i * 28;
          const s = 1 - i * 0.1;
          return (
            <g key={i}>
              <path d={`M60 ${y} C ${60 - 38 * s} ${y - 6} ${60 - 46 * s} ${y - 30 * s} ${60 - 30 * s} ${y - 40 * s} C ${60 - 18 * s} ${y - 30 * s} ${60 - 6} ${y - 14} 60 ${y}Z`} fill={fill} opacity=".9" />
              <path d={`M60 ${y - 10} C ${60 + 38 * s} ${y - 16} ${60 + 46 * s} ${y - 40 * s} ${60 + 30 * s} ${y - 50 * s} C ${60 + 18 * s} ${y - 40 * s} ${60 + 6} ${y - 24} 60 ${y - 10}Z`} fill={fill} opacity=".75" />
            </g>
          );
        })}
        <path d="M60 8 C50 -2 70 -2 60 8Z" fill={fill} />
      </svg>
    );
  }
  const shapes: Record<Exclude<LeafKind, "sprig">, string> = {
    tulsi: "M50 4 C82 26 96 70 78 112 C68 136 56 150 50 156 C44 150 32 136 22 112 C4 70 18 26 50 4Z",
    neem: "M50 2 C70 30 74 80 62 122 C58 138 53 150 50 158 C47 150 42 138 38 122 C26 80 30 30 50 2Z",
    betel: "M50 18 C30 -4 -4 20 6 62 C14 98 40 128 50 158 C60 128 86 98 94 62 C104 20 70 -4 50 18Z",
  };
  return (
    <svg viewBox="0 0 100 160" className={className} style={style} aria-hidden="true">
      <path d={shapes[kind]} fill={fill} />
      <path d="M50 10 C49 60 51 110 50 156" stroke={vein} strokeWidth="1.6" fill="none" />
      {[34, 56, 78, 100, 120].map((y, i) => (
        <g key={y} stroke={vein} strokeWidth="1" fill="none" opacity={1 - i * 0.12}>
          <path d={`M50 ${y} C 40 ${y - 6} 30 ${y - 14} 24 ${y - 24}`} />
          <path d={`M50 ${y + 4} C 60 ${y - 2} 70 ${y - 10} 76 ${y - 20}`} />
        </g>
      ))}
    </svg>
  );
}

/** Logo mark: leaf inside a gold ring. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="#D9B653" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="#D9B653" strokeOpacity=".35" strokeWidth=".8" />
      <path d="M24 9 C33 15 35 26 28 34 C26.4 36 25 37.4 24 39 C23 37.4 21.6 36 20 34 C13 26 15 15 24 9Z" fill="#D9B653" />
      <path d="M24 13 C23.6 22 24.4 30 24 38" stroke="#0B2D23" strokeWidth="1.1" fill="none" />
      <path d="M24 22 L19.5 18.5 M24 27 L28.5 23.5 M24 31 L20 28" stroke="#0B2D23" strokeWidth=".9" />
    </svg>
  );
}

/** Rotating 3D lotus built from leaf planes (CSS preserve-3d). */
export function Lotus({ className }: { className?: string }) {
  const outer = Array.from({ length: 12 }, (_, i) => i * 30);
  const inner = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
  return (
    <div className={`lotus ${className ?? ""}`} aria-hidden="true">
      <div className="lotus-tilt">
        <div className="lotus-ring lotus-outer">
          {outer.map((deg) => (
            <div key={deg} className="petal" style={{ transform: `rotateZ(${deg}deg) translateY(-38%) rotateX(-58deg)` }}>
              <Leaf kind="tulsi" fill="url(#g-sage)" vein="rgba(11,45,35,.35)" />
            </div>
          ))}
        </div>
        <div className="lotus-ring lotus-inner">
          {inner.map((deg) => (
            <div key={deg} className="petal petal-gold" style={{ transform: `rotateZ(${deg}deg) translateY(-30%) rotateX(-38deg)` }}>
              <Leaf kind="neem" fill="url(#g-gold)" vein="rgba(11,45,35,.35)" />
            </div>
          ))}
        </div>
        <div className="lotus-core" />
        <div className="lotus-halo" />
      </div>
    </div>
  );
}

/** Thin line mandala used as an ambient ornament. */
export function Mandala({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <g fill="none" stroke="#D9B653" strokeWidth=".8">
        <circle cx="200" cy="200" r="196" strokeOpacity=".35" />
        <circle cx="200" cy="200" r="150" strokeOpacity=".5" />
        <circle cx="200" cy="200" r="60" strokeOpacity=".6" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 22.5} 200 200)`} d="M200 50 C230 90 230 130 200 140 C170 130 170 90 200 50Z" strokeOpacity=".7" />
        ))}
        {Array.from({ length: 32 }, (_, i) => (
          <line key={i} transform={`rotate(${i * 11.25} 200 200)`} x1="200" y1="4" x2="200" y2="46" strokeOpacity=".3" />
        ))}
      </g>
    </svg>
  );
}

/** Layered scene for the stroke-rehab / home-care section: photo + parallax overlays. */
export function HomeScene({ photos }: { photos: string[] }) {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-layer scene-photos" data-layer="0">
        {photos.map((src, i) => (
          <div className="scene-photo" key={src} style={i ? { opacity: 0 } : undefined}>
            <Image src={src} alt="" fill sizes="(min-width: 900px) 45vw, 92vw" />
          </div>
        ))}
      </div>
      <div className="scene-layer scene-shade" data-layer="1" />
      <div className="scene-layer" data-layer="2">
        <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
          <circle cx="460" cy="140" r="180" fill="url(#g-sun)" opacity=".55" />
          <g fill="none" stroke="#D9B653" strokeOpacity=".35">
            <circle cx="300" cy="400" r="270" />
            <circle cx="300" cy="400" r="215" strokeDasharray="2 8" />
          </g>
        </svg>
      </div>
      <div className="scene-layer" data-layer="3">
        <Leaf kind="sprig" fill="url(#g-sage)" className="scene-sprig l" />
        <Leaf kind="sprig" fill="url(#g-gold)" className="scene-sprig r" />
        <Leaf kind="betel" fill="url(#g-leaf)" vein="rgba(217,182,83,.5)" className="scene-leaf" />
      </div>
    </div>
  );
}

/** Monogram used in place of a portrait until real doctor photos are supplied. */
export function Monogram({ initials }: { initials: string }) {
  return (
    <div className="monogram" aria-hidden="true">
      <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice">
        <rect width="300" height="380" fill="#103C30" />
        <circle cx="150" cy="150" r="150" fill="url(#g-sun)" opacity=".5" />
        <g fill="none" stroke="#D9B653" strokeOpacity=".35">
          <circle cx="150" cy="190" r="110" />
          <circle cx="150" cy="190" r="86" strokeDasharray="1 6" />
        </g>
        <g transform="translate(30 250) rotate(-20)" opacity=".8">
          <path d="M0 0 C30 -26 66 -26 86 0 C66 26 30 26 0 0Z" fill="url(#g-sage)" />
        </g>
        <g transform="translate(270 300) rotate(-150)" opacity=".7">
          <path d="M0 0 C30 -26 66 -26 86 0 C66 26 30 26 0 0Z" fill="url(#g-leaf)" stroke="#A5AD83" strokeOpacity=".5" />
        </g>
      </svg>
      <span>{initials}</span>
    </div>
  );
}

/** Deterministic pseudo-random numbers (same on server and client). */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return Math.round(((s - 1) / 2147483646) * 1000) / 1000;
  };
}
