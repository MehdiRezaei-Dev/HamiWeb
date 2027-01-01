# 05 — PLAN (architecture + roadmap)

## Architecture
```
src/
├─ main.tsx            providers: ThemeProvider → I18nProvider → SoundProvider → Router
├─ App.tsx             routes + layout (NavToolbar, ProgressRail, Footer, ScrollToTop)
├─ theme/
│  ├─ tokens.css       all custom properties (colors, type scale, spacing, motion, --lg-*)
│  ├─ accents.css      accent variants (amber/teal/steel)
│  └─ ThemeProvider.tsx settings state + localStorage + data-theme/--lg-* wiring + matchMedia
├─ i18n/
│  ├─ I18nProvider.tsx lang state, t(), formatNumber, html lang/dir
│  ├─ fa.ts  en.ts     dictionaries (page-scoped keys)
├─ sound/
│  ├─ SoundEngine.ts   WebAudio synth + file-slot loader
│  └─ useSound.ts      hook: play(slot) honoring effects/volume
├─ content/            typed content modules (fa+en strings per page) — runtime source of truth
│  ├─ home.ts  services.ts  projects.ts  blog.ts  privacy.ts  shared.ts
├─ components/
│  ├─ NavToolbar.tsx        sticky glisse Toolbar: brand, links, lang + theme + settings buttons
│  ├─ ProgressRail.tsx      right(start)-edge section dots on trace line (home only)
│  ├─ Footer.tsx            glass footer: contact, link columns, eNamad, effects toggle, back-to-top
│  ├─ SectionShell.tsx      numbered section wrapper (label ۰۱…, title, reveal-on-scroll)
│  ├─ ConsolePanel.tsx      hero dashboard mock (real facts, canvas trace backdrop)
│  ├─ TraceCanvas.tsx       hero ambient canvas: faint map grid + animated trace line
│  ├─ FAQAccordion.tsx      glass accordion (glisse has none)
│  ├─ ThemeStudio.tsx       glisse Sheet drawer: all global settings (R2)
│  ├─ CTAButton.tsx  GlassCard.tsx  StatFigure.tsx  Reveal.tsx
└─ pages/
   ├─ Home.tsx  ServicesIndex.tsx  ServiceDetail.tsx (template, data-driven ×5)
   ├─ Projects.tsx  BlogIndex.tsx  BlogPost.tsx (template ×4)  Privacy.tsx
```

## Roadmap (phases → see 06-PROGRESS.md for live status)
- **P0 Memory bootstrap** — ai-memory/ files. DONE.
- **P1 Crawl + scaffold** — crawl remaining pages into 03-STRINGS.md; scaffold Vite app, deps, port 1819, `npm run dev` boots.
- **P2 Design system** — tokens.css + accents, ThemeProvider (+localStorage, data-theme, --lg-*), I18nProvider (fa/en, dir switch, Persian digits), SoundEngine + slots, Theme Studio drawer.
- **P3 App shell** — routes (/, /services, /services/:slug, /projects, /blog, /blog/:slug, /privacy), NavToolbar, ProgressRail, Footer (contact/links/eNamad/effects toggle/back-to-top), 404 fallback.
- **P4 Home** — hero (TraceCanvas + ConsolePanel + headline + 2 CTAs) → 01 specialties → services grid → 02 about → 03 solutions (SegmentedControl + 01/03) → 04 process → FAQ → blog preview → 05 contact (form). Continuous scroll, Reveal-on-scroll, original section order.
- **P5 Inner pages** — ServicesIndex + ServiceDetail ×5 (template), Projects, BlogIndex + BlogPost ×4 (template), Privacy.
- **P6 Polish** — unslop 9-pass audit (spacing/color/icons/copy/type/layout/details/motion), RTL audit (logical props, bdi, digits, letter-spacing 0), a11y (aria, focus ring, contrast 4.5:1), sounds tuning, mobile 390px pass, light-theme pass.
- **P7 Ship** — `npm run build` clean → preview on 1819 → browser verification (screenshots desktop+mobile, both themes, both langs, interactions) → memory finalize.

## Verification protocol (P6/P7)
1. `npm run build` zero TS errors.
2. Browser (browser-use skill): home top/mid/bottom, services, one service detail, projects, blog, one post, privacy — desktop 1440 + mobile 390.
3. Matrix: {fa,en} × {dark,light} — no broken mirror/layout.
4. Interactions: nav links, FAQ accordion, solutions tabs, Theme Studio (all settings), language switch, form validation + success, sounds toggle, back-to-top.
5. unslop checklist + glisse rules checklist pass.
