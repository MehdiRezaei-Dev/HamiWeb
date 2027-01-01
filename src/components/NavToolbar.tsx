// NavToolbar — one floating glass pill (as the reference): the brand at
// the start end, the page links in the middle, and at the far end the
// theme, language and Studio controls with the "start a project" action.
// Below 860px the links and the action fold into a small menu of our own
// (a glass panel under the pill — plain buttons, so it works on every
// touch device). The pill condenses once the page has moved under it.

import { useEffect, useState } from "react";
import { Glass } from "glisse";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu as MenuIcon, Moon, Settings2, Sun, X } from "lucide-react";
import { brand, nav, misc } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../theme/ThemeProvider";
import { useMediaQuery } from "../lib/useMediaQuery";

const LANGUAGE_NAMES = { fa: "فارسی", en: "English" };
const EASE = [0.22, 1, 0.36, 1] as const;

function BrandMark() {
  return (
    <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
      <rect width="20" height="20" rx="6" fill="var(--accent)" />
      <path
        d="M4.5 13.5 C 7.5 13.5 7.5 6.5 10 6.5 C 12.5 6.5 12.5 13 15.5 13"
        fill="none"
        stroke="var(--accent-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="6.5" r="1.8" fill="var(--accent-ink)" />
    </svg>
  );
}

export function NavToolbar({ onOpenStudio }: { onOpenStudio: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { loc, lang, setLang } = useI18n();
  const { resolvedTheme, update } = useTheme();
  const narrow = useMediaQuery("(max-width: 860px)");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The menu closes on Escape, on an outside press, and on navigation.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onPress = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      if (!e.target.closest(".nav-wrap")) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const go = (to: string) => () => {
    setMenuOpen(false);
    navigate(to);
  };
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
      <Glass className="nav-pill" style={{ borderRadius: 999 }}>
        <a
          className="nav-brand"
          href="/"
          aria-label={loc(brand.name)}
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          <BrandMark />
          <span className="nav-brand-name">{loc(brand.name)}</span>
        </a>

        {!narrow && (
          <nav className="nav-links" aria-label={loc(nav.aria)}>
            {pages.map((page) => (
              <button
                key={page.to}
                type="button"
                className="nav-link"
                aria-current={isCurrent(page.to) ? "page" : undefined}
                onClick={go(page.to)}
              >
                {page.label}
              </button>
            ))}
          </nav>
        )}

        <div className="nav-controls">
          <button
            type="button"
            className="nav-icon"
            data-sound="switch"
            aria-label={toDark ? loc(misc.toDark) : loc(misc.toLight)}
            onClick={() => update({ themeMode: toDark ? "dark" : "light" })}
          >
            {toDark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            className="nav-icon nav-icon-text"
            data-sound="switch"
            aria-label={`${loc(misc.switchLanguage)} ${LANGUAGE_NAMES[otherLanguage]}`}
            onClick={() => setLang(otherLanguage)}
          >
            {lang === "fa" ? "EN" : "فا"}
          </button>
          <button type="button" className="nav-icon" aria-label={loc(misc.openStudio)} onClick={onOpenStudio}>
            <Settings2 size={16} />
          </button>

          {narrow ? (
            <button
              type="button"
              className="nav-icon"
              aria-label={loc(nav.menu)}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={16} /> : <MenuIcon size={16} />}
            </button>
          ) : (
            <button type="button" className="nav-cta" onClick={go("/#contact")}>
              {loc(nav.cta)}
            </button>
          )}
        </div>
      </Glass>

      <AnimatePresence>
        {narrow && menuOpen && (
          <motion.div
            className="nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <Glass className="nav-menu-panel" style={{ borderRadius: "var(--radius-card)" }}>
              {pages.map((page) => (
                <button
                  key={page.to}
                  type="button"
                  className="nav-menu-item"
                  aria-current={isCurrent(page.to) ? "page" : undefined}
                  onClick={go(page.to)}
                >
                  {page.label}
                </button>
              ))}
              <button type="button" className="nav-menu-item nav-menu-cta" onClick={go("/#contact")}>
                {loc(nav.cta)}
              </button>
            </Glass>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
