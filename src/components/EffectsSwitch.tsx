// The effects switch (mirrors the original site's «پخش جلوه‌ها»): sounds
// and ambient motion together. Turning it off is silent; turning it on
// confirms itself with a toggle sound, which has to re-enable the engine
// first. The same switch also serves the status bar, with other labels.

import { Switch } from "glisse";
import { footer } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../theme/ThemeProvider";
import { useSound } from "../sound/useSound";

interface Props {
  id?: string;
  /** For a switch that is not the effects one: its label and state. */
  label?: string;
  checked?: boolean;
  onChange?: (on: boolean) => void;
}

export function EffectsSwitch({ id, label, checked, onChange }: Props) {
  const { loc } = useI18n();
  const { settings, update } = useTheme();
  const { enableAndPlay } = useSound();

  const own = label === undefined;
  const on = own ? settings.effects : (checked ?? false);
  const name = own ? loc(footer.effects) : label;

  return (
    <span data-sound="none">
      <Switch
        id={id}
        aria-label={name}
        checked={on}
        onCheckedChange={(next) => {
          if (own) update({ effects: next });
          else onChange?.(next);
          if (next && own) enableAndPlay("toggle");
        }}
      />
    </span>
  );
}
