// PageHead — the shared top of every inner page: breadcrumb, index, title,
// lead, optional action. The hero of the page sits over the terrain, and
// the section below it continues the same scroll.

import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";
import { nav } from "../content/shared";
import type { Localized } from "../content/types";

export function PageHead({
  title,
  lead,
  index,
  trail,
  action,
}: {
  title: Localized;
  lead?: Localized;
  index?: string;
  /** The breadcrumb after Home, ending with this page. */
  trail?: { label: Localized; to?: string }[];
  action?: ReactNode;
}) {
  const { loc } = useI18n();

  return (
    <header className="content page-head">
      <nav className="breadcrumb" aria-label={loc(nav.breadcrumb)}>
        <Link to="/">{loc(nav.home)}</Link>
        {(trail ?? []).map((crumb) => (
          <span key={loc(crumb.label)} className="breadcrumb-step">
            <span aria-hidden="true">/</span>
            {crumb.to ? <Link to={crumb.to}>{loc(crumb.label)}</Link> : <span aria-current="page">{loc(crumb.label)}</span>}
          </span>
        ))}
      </nav>
      {index && (
        <span className="mono" dir="ltr">
          {index}
        </span>
      )}
      <h1 className="page-title">{loc(title)}</h1>
      {lead && <p className="page-lead">{loc(lead)}</p>}
      {action && <div>{action}</div>}
    </header>
  );
}
