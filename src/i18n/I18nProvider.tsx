// I18nProvider — language state, dir/lang on <html>, number formatting.
// Adding a language: add a Lang union member + a formatted-locale below
// (strings themselves live in src/content as {fa,en} pairs).

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { Lang, Localized } from "../content/types";
import { useTheme } from "../theme/ThemeProvider";

const LOCALES: Record<Lang, string> = { fa: "fa-IR", en: "en-US" };

interface I18nContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  loc: (value: Localized) => string;
  fmt: (n: number) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { settings, update } = useTheme();
  const lang = settings.lang;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo<I18nContextValue>(() => {
    const numberFmt = new Intl.NumberFormat(LOCALES[lang]);
    return {
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      setLang: (next) => update({ lang: next }),
      loc: (v) => v[lang],
      fmt: (n) => numberFmt.format(n),
    };
  }, [lang, update]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
