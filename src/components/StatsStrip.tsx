// StatsStrip — the facts strip under the hero. Real studio facts only
// (rule R7): service lines, journal guides, the published product, and
// where the studio is. Hairline dividers, CountUp figures.

import { MapPin } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { CountUp } from "./CountUp";
import { studio } from "../content/shared";
import { consoleFacts } from "../content/home";
import { flagship } from "../content/projects";

export function StatsStrip() {
  const { loc } = useI18n();

  return (
    <div className="stats-strip content">
      <div className="stats-cell">
        <CountUp value={consoleFacts.stats[1].value} className="stats-figure" />
        <span className="stats-label">{loc(consoleFacts.stats[1].label)}</span>
      </div>
      <div className="stats-cell">
        <CountUp value={consoleFacts.stats[3].value} className="stats-figure" />
        <span className="stats-label">{loc(consoleFacts.stats[3].label)}</span>
      </div>
      <div className="stats-cell">
        <CountUp value={1} className="stats-figure" />
        <span className="stats-label">
          {loc({ fa: "محصول منتشرشده", en: "Published product" })} — {loc(flagship.name)}
        </span>
      </div>
      <div className="stats-cell stats-cell-place">
        <MapPin size={18} aria-hidden="true" className="stats-pin" />
        <span className="stats-label">{loc(studio.addressNote)}</span>
      </div>
    </div>
  );
}
