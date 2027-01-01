// CountUp — a figure that settles from zero when it first comes into
// view. One tween per figure, once; it never runs again.

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { useI18n } from "../i18n/I18nProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { fmt } = useI18n();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, value, {
      duration: 0.9,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, fmt]);

  return (
    <span ref={ref} className={className}>
      {fmt(0)}
    </span>
  );
}
