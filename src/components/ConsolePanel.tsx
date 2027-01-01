// ConsolePanel — the hero's moment: a glass instrument panel holding what
// is true of the studio (counts taken from its own site), the live local
// time and its published product. No invented figures (rule R7).

import { Glass } from "glisse";
import { ArrowUpRight, Circle, ExternalLink } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useTehranClock } from "../lib/useTehranClock";
import { CountUp } from "./CountUp";
import { consoleFacts } from "../content/home";
import { brand, studio, misc } from "../content/shared";
import { flagship } from "../content/projects";

export function ConsolePanel() {
  const { loc } = useI18n();
  const clock = useTehranClock(true);

  return (
    <Glass className="glass-deep console" style={{ borderRadius: "var(--radius-panel)" }}>
      <div className="console-inner">
        <div className="console-head">
          <span className="mono" dir="ltr">
            {brand.latin}
          </span>
          <span className="console-clock">
            {loc(studio.location)}
            <bdi>{clock}</bdi>
          </span>
        </div>

        <ul className="console-stats" aria-label={loc(consoleFacts.title)}>
          {consoleFacts.stats.map((stat) => (
            <li key={stat.label.en} className="console-stat">
              <CountUp value={stat.value} className="console-figure" />
              <span className="console-label">{loc(stat.label)}</span>
            </li>
          ))}
        </ul>

        <ul className="console-modules" aria-label={loc(consoleFacts.linesTitle)}>
          {consoleFacts.modules.map((line, i) => (
            <li key={line.key} className="console-row">
              <span className="mono console-row-index" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="console-row-label">{loc(line.label)}</span>
              <Circle size={7} className="console-row-dot" aria-hidden="true" />
            </li>
          ))}
        </ul>

        <a
          className="console-product"
          href={flagship.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${loc(flagship.name)} — ${loc(misc.opensNew)}`}
        >
          <span className="console-product-tag">{loc(flagship.tag)}</span>
          <span className="console-product-name">{loc(flagship.name)}</span>
          <span className="console-product-link">
            <bdi>hg.hami87.com</bdi>
            <ExternalLink size={16} aria-hidden="true" />
          </span>
        </a>

        <span className="console-foot">
          {loc({ fa: "از تحلیل نیاز تا پشتیبانی توافقی", en: "From needs analysis to agreed support" })}
          <ArrowUpRight size={16} className="icon-directional" aria-hidden="true" />
        </span>
      </div>
    </Glass>
  );
}
