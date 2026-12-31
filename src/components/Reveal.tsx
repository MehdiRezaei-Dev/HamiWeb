// Reveal — the single entrance pattern of the site: fade + 12px rise,
// once, 40ms stagger by index. One easing curve (tokens.css).

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  index = 0,
  as = "div",
  className,
}: {
  children: ReactNode;
  index?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px 0px" }}
      transition={{ duration: 0.24, ease: EASE, delay: Math.min(index, 6) * 0.04 }}
    >
      {children}
    </M>
  );
}
