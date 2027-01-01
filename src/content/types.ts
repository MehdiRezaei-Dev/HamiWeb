// Content types — every string in the app is a Localized pair (fa / en).
// The runtime source of truth; ai-memory/03-STRINGS.md is the archival record.

export type Lang = "fa" | "en";

export interface Localized {
  fa: string;
  en: string;
}

/** Lucide icons that stand for a service line; resolved in components/icons.tsx. */
export type ServiceIconName = "Globe" | "AppWindow" | "BrainCircuit" | "Bot" | "AudioLines" | "Code2";

export interface ServiceSolution {
  title: Localized;
  desc: Localized;
}

export interface ServiceFaq {
  q: Localized;
  a: Localized;
}

export interface Service {
  slug: string;
  order: number; // place among the service lines, 1-based
  icon: ServiceIconName;
  title: Localized; // short name, used in cards and the footer
  short: Localized; // card text on the services index
  hero: Localized; // H1 on the detail page
  intro: Localized;
  solutions: ServiceSolution[];
  process: Localized[];
  faqs: ServiceFaq[];
  learnMore?: { label: Localized; to: string }[]; // journal links, where the original has them
}

export interface BlogSection {
  h: Localized;
  p: Localized;
}

export interface BlogPost {
  slug: string;
  title: Localized;
  subtitle: Localized;
  excerpt: Localized;
  sections: BlogSection[];
  related: { label: Localized; to: string }[];
}
