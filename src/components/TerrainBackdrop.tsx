// TerrainBackdrop — the fixed scene under every page: the contour map the
// glass bends. Painted on appearance or quality change, and on real
// resizes only. A phone's address bar changes the viewport height as you
// scroll; that is not a real resize, so it stretches the existing picture
// instead of repainting it mid-scroll.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { paintTerrain } from "./terrain";

const FULL_BUDGET = 1_600_000; // pixels the full version may compute
const LITE_BUDGET = 700_000; // and the lighter one

export function TerrainBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme, tier } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let paintedWidth = 0;
    let paintedHeight = 0;
    let timer = 0;

    const paint = () => {
      paintedWidth = canvas.clientWidth;
      paintedHeight = canvas.clientHeight;
      paintTerrain(canvas, tier === "lite" ? LITE_BUDGET : FULL_BUDGET);
    };

    const onResize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const sideways = width !== paintedWidth;
      // A quarter taller or shorter is a real change (rotation, window),
      // a few percent is the browser's own chrome coming and going.
      const tall = Math.abs(height - paintedHeight) > paintedHeight * 0.25;
      if (!sideways && !tall) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(paint, 200);
    };

    paint();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [resolvedTheme, tier]);

  return <canvas ref={ref} className="terrain" data-glisse-backdrop="" aria-hidden="true" />;
}
