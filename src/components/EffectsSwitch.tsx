// The effects switch (mirrors the original site's «پخش جلوه‌ها»): sounds and
// ambient motion together. Turning it off is silent; turning it on confirms
// itself with a toggle sound, which has to re-enable the engine first.

import { Switch } from "glisse";
import { footer } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../theme/ThemeProvider";
import { useSound } from "../sound/useSound";

export function EffectsSwitch({ id }: { id?: string }) {
  const { loc } = useI18n();
  const { settings, update } = useTheme();
  const { enableAndPlay } = useSound();

  return (
    <span data-sound="none">
      <Switch
        id={id}
        aria-label={loc(footer.effects)}
        checked={settings.effects}
        onCheckedChange={(on) => {
          update({ effects: on });
          if (on) enableAndPlay("toggle");
        }}
      />
    </span>
  );
}
