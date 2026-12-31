import type { ReactNode } from "react";
import { Glass } from "glisse";

// The two card surfaces of the site. Glass takes its shape from its radius;
// the padding and rhythm live on an inner wrapper so glisse's own drawing
// is never restyled.

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Glass className="glass-deep" style={{ borderRadius: "var(--radius-card)" }}>
      <div className={`glass-card ${className}`.trim()}>{children}</div>
    </Glass>
  );
}

export function GlassPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Glass className="glass-deep" style={{ borderRadius: "var(--radius-panel)" }}>
      <div className={`glass-panel ${className}`.trim()}>{children}</div>
    </Glass>
  );
}
