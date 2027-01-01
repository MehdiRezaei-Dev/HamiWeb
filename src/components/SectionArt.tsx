// SectionArt — one small drawn scene per section, accent-tinted and
// decorative (aria-hidden, no words inside). They give each part of the
// page something of its own without shipping a single image file.

export function ArtSpecialties() {
  return (
    <svg viewBox="0 0 220 96" aria-hidden="true" className="section-art">
      <rect x="8" y="18" width="60" height="60" rx="14" fill="var(--accent)" opacity="0.14" />
      <circle cx="38" cy="48" r="14" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <path d="M38 38 v6 l6 5" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="80" y="18" width="60" height="60" rx="14" fill="var(--accent)" opacity="0.14" />
      <rect x="94" y="36" width="32" height="24" rx="5" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <path d="M100 30 h20 M104 66 h12" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="152" y="18" width="60" height="60" rx="14" fill="var(--accent)" opacity="0.14" />
      <path d="M168 62 q14 -30 28 -4" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="196" cy="40" r="5" fill="var(--accent)" />
    </svg>
  );
}

export function ArtSolutions({ active = 0 }: { active?: number }) {
  return (
    <svg viewBox="0 0 220 96" aria-hidden="true" className="section-art">
      {[24, 48, 72].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="34"
            width="34"
            height="28"
            rx="9"
            fill="var(--accent)"
            opacity={i === active ? 0.32 : 0.12}
            stroke="var(--accent)"
            strokeOpacity={i === active ? 0.9 : 0.35}
          />
          {i < 2 && (
            <path
              d={`M${x + 34} 48 h${48 - x + x + 0}`}
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.5"
              style={{ display: i === 0 ? undefined : "none" }}
            />
          )}
        </g>
      ))}
      <path d="M58 48 H72 M92 48 H96" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
      <circle cx="186" cy="48" r="6" fill="var(--accent)" opacity={active === 2 ? 1 : 0.5} />
    </svg>
  );
}

export function ArtProcess() {
  return (
    <svg viewBox="0 0 220 96" aria-hidden="true" className="section-art">
      <path
        d="M12 62 C 50 62 54 30 92 30 S 140 66 168 58 206 34 208 34"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {[0, 1, 2, 3].map((i) => {
        const [x, y] = [
          [12, 62],
          [92, 30],
          [168, 58],
          [208, 34],
        ][i];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="9" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx={x} cy={y} r="3.5" fill="var(--accent)" />
          </g>
        );
      })}
    </svg>
  );
}

export function ArtJournal() {
  return (
    <svg viewBox="0 0 220 96" aria-hidden="true" className="section-art">
      <rect x="52" y="16" width="88" height="64" rx="10" fill="var(--accent)" opacity="0.16" />
      <rect x="66" y="10" width="88" height="64" rx="10" fill="var(--accent)" opacity="0.24" />
      <rect x="80" y="4" width="88" height="64" rx="10" fill="var(--bg-raised)" stroke="var(--hairline)" />
      <rect x="92" y="18" width="52" height="7" rx="3.5" fill="var(--text-1)" opacity="0.55" />
      <rect x="92" y="32" width="64" height="5" rx="2.5" fill="var(--text-3)" opacity="0.6" />
      <rect x="92" y="42" width="56" height="5" rx="2.5" fill="var(--text-3)" opacity="0.45" />
      <rect x="92" y="54" width="30" height="6" rx="3" fill="var(--accent)" />
    </svg>
  );
}

export function ArtContact() {
  return (
    <svg viewBox="0 0 220 96" aria-hidden="true" className="section-art">
      <path
        d="M8 70 C 60 60 70 78 110 66 S 180 40 212 46"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 5"
        opacity="0.6"
      />
      <circle cx="110" cy="66" r="16" fill="var(--accent)" opacity="0.16" />
      <path
        d="M110 52 a10 10 0 0 1 10 10 c0 7 -10 16 -10 16 s-10 -9 -10 -16 a10 10 0 0 1 10 -10 Z"
        fill="var(--accent)"
      />
      <circle cx="110" cy="62" r="4" fill="var(--bg)" />
    </svg>
  );
}
