// Privacy — the original policy, faithful, with one honest note about this
// serverless build. No section numbers: the original's headings carry it.

import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { Reveal } from "../components/Reveal";
import { PageHead } from "../components/PageHead";
import { privacy } from "../content/privacy";
import { pageTitle, phones } from "../content/shared";

export function Privacy() {
  const { loc, fmt } = useI18n();
  usePageTitle(pageTitle(privacy.title));

  const phoneLine = `${phones[0].display} ${loc({ fa: "و", en: "and" })} ${phones[1].display} — ${phones[2].display}`;

  return (
    <>
      <PageHead title={privacy.title} lead={privacy.intro} />
      <div className="content" style={{ paddingBottom: "var(--space-12)" }}>
        <div className="privacy-list">
          {privacy.sections.map((section) => (
            <Reveal key={section.h.en} className="article-section">
              <h2>{loc(section.h)}</h2>
              <p>{loc(section.p)}</p>
            </Reveal>
          ))}

          {/* Phone numbers are LTR data, whatever the reading direction. */}
          <Reveal className="article-section">
            <p dir="ltr" style={{ textAlign: "start" }}>
              <bdi>{phoneLine}</bdi>
            </p>
            <p className="form-note">
              {loc({
                fa: `نسخه بازسازی‌شده؛ آخرین بازبینی ${fmt(2026)}.`,
                en: `Rebuilt edition; last reviewed ${fmt(2026)}.`,
              })}
            </p>
          </Reveal>

          <Reveal>
            <p className="form-note">{loc(privacy.localNote)}</p>
            <Link to="/" className="card-link" style={{ marginTop: "var(--space-3)" }}>
              {loc(privacy.backHome)}
            </Link>
          </Reveal>
        </div>
      </div>
    </>
  );
}
