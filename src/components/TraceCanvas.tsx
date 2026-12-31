// TraceCanvas — the signature motif: a route with nodes drawn over the
// terrain, the backdrop the console glass bends. One bright dash travels
// the route, in the reading direction: right to left in Persian. It moves
// only while effects are on, pauses in a hidden tab, and never moves for
// reduced motion.

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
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
const LOOP_SECONDS = 14;

export function TraceCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { settings } = useTheme();
  const reduced = useReducedMotion();
  const animate = settings.effects && !reduced;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    let raf = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let colors = readColors();

    function readColors() {
      const style = getComputedStyle(root);
      const pick = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
      return { trace: pick("--accent", "#e8a33d"), node: pick("--text-3", "#73726e"), ring: pick("--hairline", "rgb(255 255 255 / 8%)") };
    }

    const draw = () => {
      if (!width || !height) return;
      const rtl = root.dir === "rtl";
      const x = (u: number) => (rtl ? 1 - u : u) * width;
      const y = (v: number) => v * height;

      const path = new Path2D();
      path.moveTo(x(ROUTE[0][0]), y(ROUTE[0][1]));
      let length = 0;
      for (let i = 1; i < ROUTE.length; i++) {
        const [ua, va] = ROUTE[i - 1];
        const [ub, vb] = ROUTE[i];
        length += Math.hypot((ub - ua) * width, (vb - va) * height);
        path.bezierCurveTo(x((ua + ub) / 2), y(va), x((ua + ub) / 2), y(vb), x(ub), y(vb));
      }
      length *= 1.1; // the curve runs a little longer than its chords

      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.ring;
      ctx.fillStyle = colors.node;
      for (const [u, v] of ROUTE) {
        ctx.beginPath();
        ctx.arc(x(u), y(v), 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x(u), y(v), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.strokeStyle = colors.trace;
      ctx.globalAlpha = 0.3;
      ctx.stroke(path);

      const dash = Math.min(140, length / 4);
      const phase = animate ? ((performance.now() / 1000) % LOOP_SECONDS) / LOOP_SECONDS : 0;
      ctx.globalAlpha = 1;
      ctx.setLineDash([dash, length]);
      ctx.lineDashOffset = -phase * (length + dash);
      ctx.stroke(path);
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const observer = new ResizeObserver(() => {
      resize();
      draw();
    });
    observer.observe(canvas);

    // Appearance, accent or language changed: redraw in the new colours and direction.
    const mutations = new MutationObserver(() => {
      colors = readColors();
      draw();
    });
    mutations.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-accent", "dir"] });

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    if (animate) start();

    return () => {
      stop();
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [animate]);

  return <canvas ref={ref} className={className} data-glisse-backdrop="" aria-hidden="true" />;
}
