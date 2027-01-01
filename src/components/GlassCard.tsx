import type { ReactNode } from "react";
import { Glass } from "glisse";

// The two surfaces of the site. Glass takes its shape from its radius;
// padding and rhythm live on an inner wrapper so glisse's own drawing is
// never restyled. Cards are interactive glass: they light under the
// pointer or finger and answer a press. Panels are still.

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Glass interactive className="glass-deep glass-card-surface" style={{ borderRadius: "var(--radius-card)" }}>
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
