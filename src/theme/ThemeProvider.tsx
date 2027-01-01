// ThemeProvider — the global settings brain (rule R2).
//
// It owns every global setting, keeps them in localStorage, and writes the
// resolved values onto <html> as data attributes that tokens.css and glisse
// read: data-theme, data-accent, data-glass, data-corner, data-effects and
// data-tier. Adding an accent, a glass level or a corner shape means one
// block in tokens.css/accents.css plus one entry here. Nothing else changes.
//
// Quality (rule R13): "auto" starts from what the device says about itself
// and then watches the frame rate; "full" and "lite" are the user's own call.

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
import { readSignals, staticVerdict, startPerfMonitor, subscribePerf, getPerf } from "../perf/perf";

export type ThemeMode = "system" | "light" | "dark";
export type AccentId = "amber" | "teal" | "steel";
export type GlassIntensity = "subtle" | "standard" | "deep";
export type CornerShape = "round" | "squircle";
export type Lang = "fa" | "en";
export type Quality = "auto" | "full" | "lite";
export type Tier = "full" | "lite";

export interface Settings {
  themeMode: ThemeMode;
  accent: AccentId;
  glass: GlassIntensity;
  corner: CornerShape;
  effects: boolean; // sounds and ambient motion together
  volume: number; // 0 to 1
  lang: Lang;
  quality: Quality;
  diagnostics: boolean; // the status bar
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
  quality: "auto",
  diagnostics: true,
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
      quality: ONE_OF(saved.quality, ["auto", "full", "lite"], DEFAULTS.quality),
      diagnostics: typeof saved.diagnostics === "boolean" ? saved.diagnostics : DEFAULTS.diagnostics,
    };
  } catch {
    return DEFAULTS; // storage unavailable or unreadable: the defaults
  }
}

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

const LOW_FPS = 38; // below this the device is struggling with the full version
const SLOW_SECONDS = 3; // for this many seconds in a row…
const WATCH_SECONDS = 40; // …within this long after load

interface ThemeContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
  /** What is actually showing, once "system" is resolved. */
  resolvedTheme: "light" | "dark";
  /** The version being drawn: full glass, or the lighter one. */
  tier: Tier;
  /** Why this tier: what the device said, or what the frame rate did. */
  tierReason: string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load);
  const [systemDark, setSystemDark] = useState(prefersDark);

  const [verdict] = useState(() => staticVerdict(readSignals()));
  const [slow, setSlow] = useState<string | null>(null);

  const resolvedTheme: "light" | "dark" =
    settings.themeMode === "system" ? (systemDark ? "dark" : "light") : settings.themeMode;

  // Auto quality: the frame rate gets the last word. If the full version
  // runs slow right after load, that device gets the lighter one — and
  // stays on it for the visit, so it never flips back and forth.
  const quality = settings.quality;
  useEffect(() => {
    if (quality !== "auto" || verdict.lite) return;

    startPerfMonitor();
    const startedAt = performance.now();
    let slowSeconds = 0;
    return subscribePerf(() => {
      const perf = getPerf();
      if (!perf.running || performance.now() - startedAt > WATCH_SECONDS * 1000) return;
      slowSeconds = perf.fps > 0 && perf.fps < LOW_FPS ? slowSeconds + 1 : 0;
      if (slowSeconds >= SLOW_SECONDS) setSlow(`${perf.fps} fps on this device`);
    });
  }, [quality, verdict.lite]);

  const tier: Tier = quality === "full" ? "full" : quality === "lite" ? "lite" : verdict.lite || slow ? "lite" : "full";
  const tierReason =
    quality === "full" || quality === "lite"
      ? "Chosen by you"
      : slow ?? (verdict.lite ? verdict.reason : "Device reports enough resources");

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
    root.dataset.tier = tier;
    // Glisse reads this: "off" keeps the frost and the lit rim but skips
    // the bending, which is most of what glass costs on a weak GPU.
    root.setAttribute("data-glisse-refraction", tier === "lite" ? "off" : "on");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // storage unavailable: the settings last for this session
    }
  }, [settings, resolvedTheme, tier]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setSlow(null);
    setSettings(DEFAULTS);
  }, []);

  const value = useMemo(
    () => ({ settings, update, reset, resolvedTheme, tier, tierReason }),
    [settings, update, reset, resolvedTheme, tier, tierReason],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
