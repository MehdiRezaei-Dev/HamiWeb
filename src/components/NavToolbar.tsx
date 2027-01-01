// NavToolbar — the floating glass pill (0.10): the brand at one end, the
// page links, and at the far end the "start a project" action plus the
// theme, language and Studio controls as circular glass buttons. Below
// 860px the links and the action fold into a menu; the controls stay in
// reach. Links are toolbar buttons with a pressed state for the page you
// are on; the bar condenses once the page has moved under it.

import { useEffect, useState } from "react";
import { Toolbar, Menu, Button } from "glisse";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu as MenuIcon, Moon, Settings2, Sun } from "lucide-react";
import { brand, nav, misc } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../theme/ThemeProvider";
import { useMediaQuery } from "../lib/useMediaQuery";

const LANGUAGE_NAMES = { fa: "فارسی", en: "English" };

export function NavToolbar({ onOpenStudio }: { onOpenStudio: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { loc, lang, setLang } = useI18n();
  const { resolvedTheme, update } = useTheme();
  const narrow = useMediaQuery("(max-width: 860px)");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (to: string) => () => navigate(to);
  const isCurrent = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const otherLanguage = lang === "fa" ? "en" : "fa";
  const toDark = resolvedTheme === "light";

  const pages = [
    { label: loc(nav.services), to: "/services" },
    { label: loc(nav.projects), to: "/projects" },
    { label: loc(nav.blog), to: "/blog" },
  ];

  return (
    <header className="nav-wrap" data-scrolled={scrolled || undefined}>
      <Toolbar
        aria-label={loc(nav.aria)}
        items={[
          <a key="brand" className="nav-brand" href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
            <span className="nav-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="22" height="22">
                <rect width="20" height="20" rx="6" fill="var(--accent)" />
                <path
                  d="M4.5 13.5 C 7.5 13.5 7.5 6.5 10 6.5 C 12.5 6.5 12.5 13 15.5 13"
                  fill="none"
                  stroke="var(--accent-ink, #1c1408)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="10" cy="6.5" r="1.8" fill="var(--accent-ink, #1c1408)" />
              </svg>
            </span>
            <span className="nav-brand-name">{loc(brand.name)}</span>
            <span className="nav-brand-latin">{brand.latin}</span>
          </a>,
          "spacer",
          ...(narrow
            ? []
            : [
                pages.map((page) => ({
                  label: page.label,
                  onSelect: go(page.to),
                  pressed: isCurrent(page.to),
                })),
                <Button key="action" size="sm" variant="filled" onClick={go("/#contact")}>
                  {loc(nav.cta)}
                </Button>,
              ]),
          <Button
            key="theme"
            size="sm"
            data-sound="switch"
            aria-label={toDark ? loc(misc.toDark) : loc(misc.toLight)}
            onClick={() => update({ themeMode: toDark ? "dark" : "light" })}
          >
            {toDark ? <Moon /> : <Sun />}
          </Button>,
          <Button
            key="language"
            size="sm"
            data-sound="switch"
            aria-label={`${loc(misc.switchLanguage)} ${LANGUAGE_NAMES[otherLanguage]}`}
            onClick={() => setLang(otherLanguage)}
          >
            {lang === "fa" ? "EN" : "فا"}
          </Button>,
          <Button key="studio" size="sm" icon={<Settings2 />} aria-label={loc(misc.openStudio)} onClick={onOpenStudio} />,
          ...(narrow
            ? [
                <Menu
                  key="menu"
                  aria-label={loc(nav.menu)}
                  icon={<MenuIcon />}
                  items={[
                    ...pages.map((page) => ({ label: page.label, onSelect: go(page.to) })),
                    "separator",
                    { label: loc(nav.cta), onSelect: go("/#contact") },
                  ]}
                />,
              ]
            : []),
        ]}
      />
    </header>
  );
}
