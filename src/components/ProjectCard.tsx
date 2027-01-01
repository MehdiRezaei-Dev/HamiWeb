// ProjectCard — the interactive image card of the work section: a
// code-drawn scene, a tag pill, the title and a circular arrow. Hover or
// touch lifts the card, breathes the scene, and slides the arrow — all
// transforms, one timing family.

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import type { Localized } from "../content/types";
import { misc } from "../content/shared";

export interface ProjectCardData {
  tag: Localized;
  title: Localized;
  subtitle: Localized;
  href: string;
  external?: boolean;
}

export function ProjectCard({
  data,
  index = 0,
  onNavigate,
  children,
}: {
  data: ProjectCardData;
  index?: number;
  /** Internal routes go through the router; absent = plain anchor. */
  onNavigate?: (to: string) => void;
  children: ReactNode; // the drawn "image"
}) {
  const { loc } = useI18n();

  const inner = (
    <>
      <div className="work-scene">{children}</div>
      <div className="work-tag">{loc(data.tag)}</div>
      <div className="work-row">
        <span className="work-title">{loc(data.title)}</span>
        <span className="work-subtitle">{loc(data.subtitle)}</span>
      </div>
      <span className="work-arrow">
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </>
  );

  const cls = "work-card";
  const aria = `${loc(data.title)} — ${loc(data.subtitle)}`;

  if (data.external) {
    return (
      <a
        className={cls}
        href={data.href}
        target="_blank"
        rel="noreferrer"
        aria-label={aria}
        data-motion-index={index}
      >
        {inner}
      </a>
    );
  }

  return (
    <a
      className={cls}
      href={data.href}
      aria-label={aria}
      data-motion-index={index}
      onClick={(e) => {
        if (!onNavigate) return;
        e.preventDefault();
        onNavigate(data.href);
      }}
    >
      {inner}
    </a>
  );
}

/** Scenes are drawn here so both the home section and the Projects page share them. */
export function SceneAttendance() {
  // حامی حضور: a phone with a check-in card
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="190" fill="var(--terrain-high)" />
      <circle cx="60" cy="40" r="90" fill="var(--accent)" opacity="0.14" />
      <rect x="122" y="18" width="76" height="154" rx="14" fill="var(--bg-raised)" stroke="var(--hairline)" />
      <rect x="132" y="34" width="56" height="7" rx="3.5" fill="var(--text-1)" opacity="0.6" />
      <rect x="132" y="48" width="40" height="5" rx="2.5" fill="var(--text-3)" opacity="0.7" />
      <rect x="132" y="64" width="56" height="34" rx="8" fill="var(--accent)" opacity="0.9" />
      <circle cx="160" cy="81" r="10" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M155 81 l4 4 l7 -8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="132" y="106" width="56" height="6" rx="3" fill="var(--text-3)" opacity="0.5" />
      <rect x="132" y="118" width="44" height="6" rx="3" fill="var(--text-3)" opacity="0.35" />
      <rect x="132" y="136" width="56" height="24" rx="8" fill="var(--text-1)" opacity="0.08" />
      <path d="M138 148 h44 M138 154 h30" stroke="var(--text-3)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function SceneDashboard() {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="190" fill="var(--terrain-high)" />
      <circle cx="280" cy="30" r="100" fill="var(--accent)" opacity="0.12" />
      <rect x="26" y="30" width="268" height="130" rx="12" fill="var(--bg-raised)" stroke="var(--hairline)" />
      <rect x="42" y="46" width="70" height="8" rx="4" fill="var(--text-1)" opacity="0.6" />
      <rect x="42" y="66" width="52" height="26" rx="6" fill="var(--accent)" opacity="0.18" />
      <rect x="42" y="72" width="30" height="12" rx="3" fill="var(--accent)" />
      <polyline
        points="110,120 140,102 170,110 200,84 230,76 262,54"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [140, 102],
        [200, 84],
        [262, 54],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="var(--accent)" />
      ))}
      {[42, 62, 82].map((x) => (
        <rect key={x} x={x} y="146" width="12" height="8" rx="2" fill="var(--text-3)" opacity="0.4" />
      ))}
    </svg>
  );
}

export function SceneSite() {
  return (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="190" fill="var(--terrain-high)" />
      <circle cx="40" cy="170" r="110" fill="var(--accent)" opacity="0.12" />
      <rect x="52" y="26" width="216" height="140" rx="10" fill="var(--bg-raised)" stroke="var(--hairline)" />
      <rect x="66" y="40" width="44" height="8" rx="4" fill="var(--text-1)" opacity="0.6" />
      <rect x="196" y="40" width="24" height="8" rx="4" fill="var(--accent)" />
      <rect x="228" y="40" width="24" height="8" rx="4" fill="var(--text-3)" opacity="0.5" />
      <rect x="66" y="62" width="120" height="10" rx="5" fill="var(--text-1)" opacity="0.5" />
      <rect x="66" y="78" width="90" height="6" rx="3" fill="var(--text-3)" opacity="0.55" />
      <rect x="66" y="96" width="88" height="58" rx="8" fill="var(--text-1)" opacity="0.1" />
      <rect x="74" y="108" width="30" height="20" fill="var(--accent)" opacity="0.4" />
      <rect x="182" y="96" width="86" height="26" rx="8" fill="var(--text-1)" opacity="0.1" />
      <rect x="182" y="128" width="86" height="26" rx="8" fill="var(--text-1)" opacity="0.1" />
    </svg>
  );
}

export const miscOpensNew = misc.opensNew;
