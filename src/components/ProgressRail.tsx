// ProgressRail — the home page's section rail: a hairline trace with dots,
// one per section, on the inline-start edge. Active state follows an
// IntersectionObserver; hidden below 1024px.

import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";

export const HOME_SECTIONS = [
  "hero",
  "specialties",
  "services",
  "work",
  "about",
  "solutions",
  "process",
  "faq",
  "blog",
  "contact",
] as const;

export function ProgressRail() {
  const { loc, fmt } = useI18n();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = HOME_SECTIONS.indexOf(entry.target.id as (typeof HOME_SECTIONS)[number]);
            if (i >= 0) setActive(i);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of HOME_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const labels: Record<string, { fa: string; en: string }> = {
    hero: { fa: "آغاز", en: "Start" },
    specialties: { fa: "تخصص‌ها", en: "Specialties" },
    services: { fa: "خدمات", en: "Services" },
    work: { fa: "کارها", en: "Work" },
    about: { fa: "درباره", en: "About" },
    solutions: { fa: "راهکارها", en: "Solutions" },
    process: { fa: "فرایند", en: "Process" },
    faq: { fa: "پرسش‌ها", en: "FAQ" },
    blog: { fa: "مجله", en: "Journal" },
    contact: { fa: "تماس", en: "Contact" },
  };

  return (
    <nav className="rail" aria-label={loc({ fa: "فهرست بخش‌ها", en: "Section index" })}>
      {HOME_SECTIONS.map((id, i) => (
        <button
          key={id}
          type="button"
          className={`rail-dot${i === active ? " is-active" : ""}`}
          aria-label={`${loc(labels[id])} ${fmt(i + 1)} ${loc({ fa: "از", en: "of" })} ${fmt(HOME_SECTIONS.length)}`}
          aria-current={i === active ? "true" : undefined}
          onClick={() =>
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="rail-tip">{loc(labels[id])}</span>
        </button>
      ))}
    </nav>
  );
}
