// AmbientLight — three large, very soft pools of accent light fixed behind
// everything, under the glass. They give the map a mood the glass can
// bend, like the reference's gradient lighting. No animation loop: the
// pools sit still and drift a few pixels with scroll (one transform each,
// only while a scroll frame is pending). The lite tier gets them still.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";

export function AmbientLight() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const { settings, tier } = useTheme();
  const drift = tier === "full" && settings.effects;

  useEffect(() => {
    if (!drift) return;
    const layers = [a.current, b.current, c.current].filter(Boolean) as HTMLDivElement[];
    let raf = 0;
    let lastY = -1;

    const paint = () => {
      raf = 0;
      // Small factors: each layer breathes differently as the page moves.
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;
      layers[0].style.translate = `0 ${y * 0.03}px`;
      layers[1].style.translate = `0 ${y * -0.02}px`;
      layers[2].style.translate = `0 ${y * 0.05}px`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [drift]);

  return (
    <div className="ambient-light" aria-hidden="true">
      <div ref={a} className="ambient-pool ambient-pool-1" />
      <div ref={b} className="ambient-pool ambient-pool-2" />
      <div ref={c} className="ambient-pool ambient-pool-3" />
    </div>
  );
}
