// TerrainBackdrop — the fixed scene under every page: the contour map that
// gives the glass something to bend. Painted once per appearance change.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { paintTerrain } from "./terrain";

export function TerrainBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let timer = 0;
    const paint = () => paintTerrain(canvas);
    paint();
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(paint, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [resolvedTheme]);

  return <canvas ref={ref} className="terrain" data-glisse-backdrop="" aria-hidden="true" />;
}
