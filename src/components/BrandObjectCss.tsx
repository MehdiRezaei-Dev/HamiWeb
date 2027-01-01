// BrandObjectCss — the lite-tier twin of the 3D mark: the same "H"
// silhouette with layered shading for depth, floating gently and tilting
// toward the pointer with a transform. No WebGL, near-zero cost.

import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";

export function BrandObjectCss({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { settings, resolvedTheme } = useTheme();
  const accent = settings.accent;
  const light = resolvedTheme === "light";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let t0 = performance.now();
    let moving = false;

    const step = (now: number) => {
      const t = (now - t0) / 1000;
      const floatY = Math.sin(t * 0.9) * 7;
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      el.style.transform = `translate(-50%, -50%) rotateX(${-y * 10 + floatY * 0.3}deg) rotateY(${x * 12}deg) translateY(${floatY}px)`;
      if (Math.abs(tx - x) > 0.004 || Math.abs(ty - y) > 0.004 || true) {
        raf = requestAnimationFrame(step); // gentle float never settles
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - rect.left) / rect.width - 0.5));
      ty = Math.max(-1, Math.min(1, (e.clientY - rect.top) / rect.height - 0.5));
      if (!moving) {
        moving = true;
        t0 = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Colours track the accent so a later palette swap needs no change here.
  const tone = { amber: "#f0a848", teal: "#52bdb0", steel: "#95aac0" }[accent] ?? "#f0a848";
  const deep = { amber: "#9a6210", teal: "#14655a", steel: "#43596c" }[accent] ?? "#9a6210";
  const face = light ? deep : tone;
  const side = light ? tone : deep;

  return (
    <div ref={ref} className={className} style={{ perspective: "800px" }} aria-hidden="true">
      <svg viewBox="0 0 120 120" width="100%" height="100%" style={{ filter: "drop-shadow(0 14px 30px rgb(0 0 0 / 25%))" }}>
        <defs>
          <linearGradient id="brand-h" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={face} />
            <stop offset="1" stopColor={side} />
          </linearGradient>
        </defs>
        {/* the H mark, with an extruded side */}
        <path d="M34 26 h16 v22 h20 V26 h16 v68 h-16 V62 h-20 v32 H34 Z" fill="url(#brand-h)" />
        <path d="M34 26 h16 v6 h-16 Z M70 26 h16 v6 h-16 Z M34 88 h16 v6 H34 Z M70 88 h16 v6 h-16 Z M50 48 h20 v14 h-20 Z" fill={side} opacity="0.55" />
      </svg>
    </div>
  );
}
