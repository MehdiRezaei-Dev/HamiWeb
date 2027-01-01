// ThemeStudio — the global settings sheet (rule R2). Every setting that
// shapes the whole site lives here, applies at once and persists.
// Press sounds come from GlobalSounds through each row's data-sound.

import { Sheet, Slider, Select, Button } from "glisse";
import { RotateCcw } from "lucide-react";
import { footer, themeStudio, quality, diag } from "../content/shared";
import { ACCENTS, useTheme, type AccentId, type GlassIntensity, type ThemeMode, type CornerShape, type Quality } from "../theme/ThemeProvider";
import { useI18n } from "../i18n/I18nProvider";
import { useSound } from "../sound/useSound";
import { useMediaQuery } from "../lib/useMediaQuery";
import { EffectsSwitch } from "./EffectsSwitch";
import { Segmented } from "./Segmented";

const CORNERS = [
  { value: "round", label: { fa: "گرد", en: "Round" } },
  { value: "squircle", label: { fa: "نرم", en: "Soft" } },
];

export function ThemeStudio({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { loc, lang, setLang } = useI18n();
  const { settings, update, reset } = useTheme();
  const { play } = useSound();
  const narrow = useMediaQuery("(max-width: 640px)");
  const t = themeStudio;

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) play("close");
        onOpenChange(next);
      }}
      title={loc(t.title)}
      closeButton
      fullWidth={narrow}
    >
      <div className="studio">
        <fieldset className="studio-row" data-sound="toggle">
          <legend>{loc(t.appearance)}</legend>
          <Segmented
            aria-label={loc(t.appearance)}
            items={[
              { value: "system", label: loc(t.system) },
              { value: "light", label: loc(t.light) },
              { value: "dark", label: loc(t.dark) },
            ]}
            value={settings.themeMode}
            onValueChange={(value) => update({ themeMode: value as ThemeMode })}
          />
        </fieldset>

        <fieldset className="studio-row" data-sound="switch">
          <legend>{loc(t.accent)}</legend>
          <Segmented
            aria-label={loc(t.accent)}
            items={ACCENTS.map((accent) => ({ value: accent.id, label: loc(accent.name) }))}
            value={settings.accent}
            onValueChange={(value) => update({ accent: value as AccentId })}
          />
        </fieldset>

        <fieldset className="studio-row" data-sound="toggle">
          <legend>{loc(t.glass)}</legend>
          <Segmented
            aria-label={loc(t.glass)}
            items={[
              { value: "subtle", label: loc(t.subtle) },
              { value: "standard", label: loc(t.standard) },
              { value: "deep", label: loc(t.deep) },
            ]}
            value={settings.glass}
            onValueChange={(value) => update({ glass: value as GlassIntensity })}
          />
        </fieldset>

        <fieldset className="studio-row" data-sound="toggle">
          <legend>{loc(t.corners)}</legend>
          <Segmented
            aria-label={loc(t.corners)}
            items={CORNERS.map((corner) => ({ value: corner.value, label: loc(corner.label) }))}
            value={settings.corner}
            onValueChange={(value) => update({ corner: value as CornerShape })}
          />
        </fieldset>

        <fieldset className="studio-row">
          <legend>{loc(footer.effects)}</legend>
          <EffectsSwitch id="studio-effects" />
        </fieldset>

        <fieldset className="studio-row">
          <legend>{loc(t.volume)}</legend>
          <div className="studio-volume">
            <Slider
              aria-label={loc(t.volume)}
              value={Math.round(settings.volume * 100)}
              onValueChange={(value) => update({ volume: value / 100 })}
            />
            <Button size="sm" data-sound="none" onClick={() => play("switch")}>
              {loc(t.testSound)}
            </Button>
          </div>
        </fieldset>

        <fieldset className="studio-row">
          <legend>{loc(t.language)}</legend>
          <Select
            aria-label={loc(t.language)}
            value={lang}
            onValueChange={(value) => setLang(value as "fa" | "en")}
            items={[
              { value: "fa", label: "فارسی" },
              { value: "en", label: "English" },
            ]}
          />
        </fieldset>

        <fieldset className="studio-row" data-sound="toggle">
          <legend>{loc(quality.title)}</legend>
          <Segmented
            aria-label={loc(quality.title)}
            items={[
              { value: "auto", label: loc(quality.auto) },
              { value: "full", label: loc(quality.full) },
              { value: "lite", label: loc(quality.lite) },
            ]}
            value={settings.quality}
            onValueChange={(value) => update({ quality: value as Quality })}
          />
          <p className="studio-note">{loc(diag.qualityHint)}</p>
        </fieldset>

        <fieldset className="studio-row">
          <legend>{loc(quality.statusBar)}</legend>
          <EffectsSwitch
            id="studio-status"
            label={loc(quality.statusBar)}
            checked={settings.diagnostics}
            onChange={(on) => update({ diagnostics: on })}
          />
        </fieldset>

        <div className="studio-foot">
          <Button size="sm" data-sound="none" icon={<RotateCcw />} onClick={() => { play("switch"); reset(); }}>
            {loc(t.reset)}
          </Button>
          <span className="meta">Beta {__APP_VERSION__}</span>
        </div>
      </div>
    </Sheet>
  );
}
