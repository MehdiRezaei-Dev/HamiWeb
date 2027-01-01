// TraceCanvas — the signature motif: a route with nodes drawn over the
// terrain, the backdrop the console glass bends. A still drawing, made
// once per size, colour or direction; it never animates (the travelling
// dash it used to have forced every glass over it to re-filter each frame).
// Desktop only: on a phone the route crossed the headline.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";

// The route in unit space (0–1), left to right.
const ROUTE: [number, number][] = [
  [0.04, 0.76],
  [0.2, 0.5],
  [0.36, 0.62],
  [0.52, 0.34],
  [0.68, 0.46],
  [0.84, 0.2],
  [0.97, 0.3],
];

export function TraceCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const root = document.documentElement;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const style = getComputedStyle(root);
      const pick = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
      const trace = pick("--accent", "#e8a33d");
      const node = pick("--text-3", "#73726e");
      const ring = pick("--hairline", "rgb(255 255 255 / 8%)");
      const rtl = root.dir === "rtl";
      const x = (u: number) => (rtl ? 1 - u : u) * width;
      const y = (v: number) => v * height;

      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      ctx.strokeStyle = ring;
      ctx.fillStyle = node;
      for (const [u, v] of ROUTE) {
        ctx.beginPath();
        ctx.arc(x(u), y(v), 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x(u), y(v), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const path = new Path2D();
      path.moveTo(x(ROUTE[0][0]), y(ROUTE[0][1]));
      for (let i = 1; i < ROUTE.length; i++) {
        const [ua, va] = ROUTE[i - 1];
        const [ub, vb] = ROUTE[i];
        path.bezierCurveTo(x((ua + ub) / 2), y(va), x((ua + ub) / 2), y(vb), x(ub), y(vb));
      }
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = trace;
      ctx.globalAlpha = 0.32;
      ctx.stroke(path);
      ctx.globalAlpha = 1;
    };

    draw();
    // Appearance, accent or language changed: redraw once.
    const mutations = new MutationObserver(draw);
    mutations.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-accent", "dir"] });
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [resolvedTheme]);

  return <canvas ref={ref} className={className} data-glisse-backdrop="" aria-hidden="true" />;
}
