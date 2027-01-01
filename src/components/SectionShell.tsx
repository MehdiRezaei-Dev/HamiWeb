// SectionShell — numbered section wrapper: mono index + title + lead,
// consistent rhythm across every page.

import type { ReactNode } from "react";
import type { Localized } from "../content/types";
import { useI18n } from "../i18n/I18nProvider";
import { Reveal } from "./Reveal";

export function SectionShell({
  id,
  index,
  title,
  lead,
  children,
  wide = false,
}: {
  id?: string;
  index?: string;
  title: Localized;
  lead?: Localized;
  children: ReactNode;
  wide?: boolean;
}) {
  const { loc } = useI18n();
  return (
    <section id={id} className="section">
      <div className="content" style={wide ? { maxWidth: 1440 } : undefined}>
        <Reveal className="section-head">
          {index !== undefined && (
            <span className="meta" dir="ltr">
              {index}
            </span>
          )}
          <h2 className="section-title">{loc(title)}</h2>
          {lead && <p className="section-lead">{loc(lead)}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
