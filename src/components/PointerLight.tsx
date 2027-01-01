// PointerLight — a soft light that follows the pointer or the finger with
// a little lag, under the glass. It is what the glass bends as you move:
// the cards warm where it passes beneath them. It only animates while it
// is catching up (a transform on one layer), so it costs nothing at rest.
// Off in the lite tier and when effects are off.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";

export function PointerLight() {
  const ref = useRef<HTMLDivElement>(null);
  const { settings, tier } = useTheme();
  const active = tier === "full" && settings.effects;

  useEffect(() => {
    const light = ref.current;
    if (!light || !active) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight * 0.35;
    let x = targetX;
    let y = targetY;
    let raf = 0;
    let moving = false;

    const step = () => {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        raf = requestAnimationFrame(step);
      } else {
        moving = false;
      }
    };
    const moveTo = (px: number, py: number) => {
      targetX = px;
      targetY = py;
      if (!moving) {
        moving = true;
        raf = requestAnimationFrame(step);
      }
    };

    const onPointer = (e: PointerEvent) => moveTo(e.clientX, e.clientY);
    // Scrolling moves the page over the map; the light drifts a little with it.
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      moveTo(targetX, Math.min(window.innerHeight, Math.max(0, targetY - delta * 0.12)));
    };

    light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [active]);

  if (!active) return null;
  return <div ref={ref} className="light ambient" aria-hidden="true" />;
}
