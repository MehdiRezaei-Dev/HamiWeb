// I18nProvider — language state, dir/lang on <html>, number formatting.
// Adding a language: add a Lang union member + a locale below (strings
// themselves live in src/content as {fa,en} pairs).
//
// Digits are always Latin (0–9), in both languages — a rule from the user.

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { Lang, Localized } from "../content/types";
import { useTheme } from "../theme/ThemeProvider";


interface I18nContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  loc: (value: Localized) => string;
  fmt: (n: number) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

// Latin digits for everyone: numberingSystem latn on either locale.
const NUMBERS: Record<Lang, Intl.NumberFormat> = {
  fa: new Intl.NumberFormat("fa-IR-u-nu-latn"),
  en: new Intl.NumberFormat("en-GB"),
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const { settings, update } = useTheme();
  const lang = settings.lang;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo<I18nContextValue>(() => {
    const numberFmt = NUMBERS[lang];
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
