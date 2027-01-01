// useSound — the engine follows the effects toggle and volume, and opens
// on the first press or key. Components only call play().

import { useEffect } from "react";
import { soundEngine, type SoundSlot } from "./SoundEngine";
import { useTheme } from "../theme/ThemeProvider";

export function useSound() {
  const { settings } = useTheme();

  useEffect(() => {
    soundEngine.setEnabled(settings.effects);
    soundEngine.setVolume(settings.volume);
  }, [settings.effects, settings.volume]);

  useEffect(() => {
    const unlock = () => soundEngine.unlock();
    window.addEventListener("pointerdown", unlock, { once: true, capture: true });
    window.addEventListener("keydown", unlock, { once: true, capture: true });
    return () => {
      window.removeEventListener("pointerdown", unlock, { capture: true });
      window.removeEventListener("keydown", unlock, { capture: true });
    };
  }, []);

  return {
    play: (slot: SoundSlot) => soundEngine.play(slot),
    /** For a control that turns effects back on: it must open the engine itself. */
    enableAndPlay: (slot: SoundSlot) => {
      soundEngine.setEnabled(true);
      soundEngine.play(slot);
    },
  };
}
