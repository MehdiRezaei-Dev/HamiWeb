// GlobalSounds — one listener pair gives the whole site its press and hover
// sounds, so no component has to wire a click. An ancestor with
// data-sound names another slot for a control ("toggle", "switch", "none").
// Events that are not presses (a sheet closing, a form refused) are played
// by the component that knows about them.

import { useEffect } from "react";
import { soundEngine, type SoundSlot } from "../sound/SoundEngine";

const PRESSABLE = "button, a, [role='button'], input[type='checkbox'], input[type='radio']";

function closest(target: EventTarget | null, selector: string) {
  return target instanceof Element ? target.closest(selector) : null;
}

export function GlobalSounds() {
  useEffect(() => {
    const onPress = (e: MouseEvent) => {
      if (!closest(e.target, PRESSABLE)) return;
      const named = closest(e.target, "[data-sound]");
      const slot = named?.getAttribute("data-sound");
      if (slot === "none") return;
      soundEngine.play((slot as SoundSlot) ?? "click");
    };

    let hovered: Element | null = null;
    const onHover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // a finger has no hover
      const target = closest(e.target, PRESSABLE);
      if (!target || target === hovered) return;
      hovered = target;
      soundEngine.play("hover");
    };

    document.addEventListener("click", onPress, true);
    document.addEventListener("pointerover", onHover, true);
    return () => {
      document.removeEventListener("click", onPress, true);
      document.removeEventListener("pointerover", onHover, true);
    };
  }, []);

  return null;
}
