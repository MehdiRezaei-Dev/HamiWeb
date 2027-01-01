// MockupWindow — a code-drawn website window: browser chrome + an SVG
// "screenshot". Three scenes ship with it (architecture, coffee shop,
// analytics). Everything is drawn, so it stays sharp, themes with the
// accent, weighs nothing, and works in both directions.

import type { ReactNode } from "react";

export type MockupScene = "architecture" | "coffee" | "analytics";

function Scene({ scene }: { scene: MockupScene }) {
  switch (scene) {
    case "architecture":
      return (
        <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
          <rect width="200" height="130" fill="var(--bg-raised-2)" />
          {/* sky + building */}
          <rect width="200" height="86" fill="var(--terrain-high)" opacity="0.7" />
          <rect x="36" y="34" width="76" height="52" fill="var(--text-1)" opacity="0.16" />
          <rect x="44" y="42" width="16" height="10" fill="var(--accent)" opacity="0.5" />
          <rect x="66" y="42" width="16" height="10" fill="var(--accent)" opacity="0.35" />
          <rect x="44" y="58" width="16" height="10" fill="var(--accent)" opacity="0.3" />
          <rect x="66" y="58" width="16" height="10" fill="var(--accent)" opacity="0.45" />
          <rect x="88" y="30" width="34" height="56" fill="var(--text-1)" opacity="0.24" />
          <rect x="126" y="52" width="52" height="34" fill="var(--text-1)" opacity="0.12" />
          {/* headline block */}
          <rect x="12" y="96" width="66" height="7" rx="3.5" fill="var(--text-1)" opacity="0.55" />
          <rect x="12" y="108" width="46" height="5" rx="2.5" fill="var(--text-3)" opacity="0.6" />
          <rect x="12" y="118" width="34" height="5" rx="2.5" fill="var(--accent)" />
        </svg>
      );
    case "coffee":
      return (
        <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
          <rect width="200" height="130" fill="#2a2320" />
          {/* cup */}
          <ellipse cx="138" cy="86" rx="26" ry="8" fill="#000" opacity="0.35" />
          <path d="M116 52 h44 l-6 34 a16 8 0 0 1 -32 0 Z" fill="#8a6a52" />
          <ellipse cx="138" cy="52" rx="22" ry="6" fill="#5d4433" />
          <path d="M160 58 q16 2 12 16 q-3 10 -14 8" stroke="#8a6a52" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* steam */}
          <path d="M132 40 q4 -8 0 -14 M144 42 q4 -8 0 -16" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.4" strokeLinecap="round" />
          {/* menu lines */}
          <rect x="14" y="30" width="60" height="8" rx="4" fill="#f5efe8" opacity="0.85" />
          <rect x="14" y="44" width="40" height="5" rx="2.5" fill="#f5efe8" opacity="0.45" />
          <rect x="14" y="100" width="52" height="6" rx="3" fill="#f0a848" />
        </svg>
      );
    case "analytics":
      return (
        <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
          <rect width="200" height="130" fill="var(--bg-raised-2)" />
          <rect x="0" y="0" width="52" height="130" fill="var(--text-1)" opacity="0.06" />
          {[24, 44, 64, 84, 104].map((y) => (
            <rect key={y} x="10" y={y} width="32" height="6" rx="3" fill="var(--text-3)" opacity="0.35" />
          ))}
          {/* figure + chart */}
          <rect x="64" y="18" width="56" height="10" rx="5" fill="var(--text-1)" opacity="0.6" />
          <rect x="64" y="34" width="40" height="6" rx="3" fill="var(--accent)" />
          <polyline
            points="64,100 86,88 108,92 130,72 152,64 176,44"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [86, 88],
            [130, 72],
            [176, 44],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="var(--accent)" />
          ))}
          <rect x="64" y="108" width="112" height="1.5" fill="var(--text-3)" opacity="0.3" />
        </svg>
      );
  }
}

export function MockupWindow({
  scene,
  title,
  className,
  style,
  children,
}: {
  scene: MockupScene;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={`mockup ${className ?? ""}`.trim()} style={style} aria-hidden="true">
      <div className="mockup-bar">
        <span className="mockup-dot" />
        <span className="mockup-dot" />
        <span className="mockup-dot" />
        {title && <span className="mockup-title">{title}</span>}
      </div>
      <div className="mockup-body">
        <Scene scene={scene} />
        {children}
      </div>
    </div>
  );
}
