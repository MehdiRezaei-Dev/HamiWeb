// ThemeProvider — the global settings brain (rule R2).
//
// It owns every global setting, keeps them in localStorage, and writes the
// resolved values onto <html> as data attributes that tokens.css and glisse
// read: data-theme (light | dark), data-accent, data-glass, data-corner and
// data-effects. Adding an accent, a glass level or a corner shape means one
// block in tokens.css/accents.css plus one entry here. Nothing else changes.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "system" | "light" | "dark";
export type AccentId = "amber" | "teal" | "steel";
export type GlassIntensity = "subtle" | "standard" | "deep";
export type CornerShape = "round" | "squircle";
export type Lang = "fa" | "en";

export interface Settings {
  themeMode: ThemeMode;
  accent: AccentId;
  glass: GlassIntensity;
  corner: CornerShape;
  effects: boolean; // sounds and ambient motion together
  volume: number; // 0 to 1
  lang: Lang;
}

/** Accent names as the Theme Studio shows them; colours live in theme/accents.css. */
export const ACCENTS: { id: AccentId; name: { fa: string; en: string } }[] = [
  { id: "amber", name: { fa: "کهربایی", en: "Amber" } },
  { id: "teal", name: { fa: "فیروزه‌ای", en: "Teal" } },
  { id: "steel", name: { fa: "فولادی", en: "Steel" } },
];

// index.html carries a copy of these defaults in its before-paint script,
// so the first frame already has the saved appearance.
export const DEFAULTS: Settings = {
  themeMode: "system",
  accent: "amber",
  glass: "standard",
  corner: "round",
  effects: true,
  volume: 0.6,
  lang: "fa",
};

const STORAGE_KEY = "hami.settings.v1";

const ONE_OF = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
  typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;

function load(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Settings>;
    return {
      themeMode: ONE_OF(saved.themeMode, ["system", "light", "dark"], DEFAULTS.themeMode),
      accent: ONE_OF(saved.accent, ACCENTS.map((a) => a.id), DEFAULTS.accent),
      glass: ONE_OF(saved.glass, ["subtle", "standard", "deep"], DEFAULTS.glass),
      corner: ONE_OF(saved.corner, ["round", "squircle"], DEFAULTS.corner),
      effects: typeof saved.effects === "boolean" ? saved.effects : DEFAULTS.effects,
      volume: typeof saved.volume === "number" && saved.volume >= 0 && saved.volume <= 1 ? saved.volume : DEFAULTS.volume,
      lang: ONE_OF(saved.lang, ["fa", "en"], DEFAULTS.lang),
    };
  } catch {
    return DEFAULTS; // storage unavailable or unreadable: the defaults
  }
}

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

interface ThemeContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
  /** What is actually showing, once "system" is resolved. */
  resolvedTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load);
  const [systemDark, setSystemDark] = useState(prefersDark);

  const resolvedTheme: "light" | "dark" =
    settings.themeMode === "system" ? (systemDark ? "dark" : "light") : settings.themeMode;

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // A layout effect, so anything painted from these attributes in a passive
  // effect (the terrain, the trace) already sees the new appearance.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.accent = settings.accent;
    root.dataset.glass = settings.glass;
    root.dataset.corner = settings.corner;
    root.dataset.effects = settings.effects ? "on" : "off";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // storage unavailable: the settings last for this session
    }
  }, [settings, resolvedTheme]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setSettings(DEFAULTS), []);

  const value = useMemo(
    () => ({ settings, update, reset, resolvedTheme }),
    [settings, update, reset, resolvedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
