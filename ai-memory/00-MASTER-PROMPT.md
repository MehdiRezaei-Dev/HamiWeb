# MASTER PROMPT — Hami Website (Liquid Glass Rebuild)

> **READ THIS FILE FIRST.** This is the single entry point for any AI (or human) continuing this project.
> It was created by the AI session of 2026-12-30 and is kept up to date at every milestone.
> Every fact, rule and setting lives in the files below — this file only indexes them and states the non-negotiable rules.

## Project in one paragraph
Rebuild of **Hami87.com** ("استودیو حامی" / Studio Hami — a Yazd, Iran studio building websites, custom software, AI & AI agents, and digital content) as a premium **Apple Liquid Glass** web app, styled after dark control-room dashboards (rondesignlab reference), continuous-scrollytelling, bilingual **فارسی (default, RTL) + English (LTR)**, dark/light/system themes, engineered sound effects (synth engine + sample slots), with a global Theme Studio. Delivered as a **ready-to-ship Vite + React + TypeScript app served at http://localhost:1819** — never a single HTML file.

## Memory map — read in this order
| File | What it holds |
| --- | --- |
| `01-RULES.md` | The user's standing rules and the design-language gate. **Binding.** |
| `02-ORIGINAL-SITE.md` | Everything crawled from the live Hami87.com: routes, section order, behavior, eNamad ID, phones. Re-crawl instructions included. |
| `03-STRINGS.md` | ALL extracted strings (fa + en) for every page. The content source of truth. |
| `04-SETTINGS.md` | Design tokens, theme settings spec, sound slot map, i18n config, port/env facts. |
| `05-PLAN.md` | Architecture and the full phase roadmap. |
| `06-PROGRESS.md` | What is DONE, IN PROGRESS, and WHAT'S AHEAD + changelog. Update at every milestone. |
| `07-DECISIONS.md` | Every decision with its reason (accent color, stack, sound engine…). Do not silently overturn. |

## Non-negotiable rules (summary — full text in 01-RULES.md)
1. **Liquid Glass or nothing.** Use the `glisse` React library (Apple Liquid Glass). Glass must always have something behind it (`data-glisse-backdrop`). Configure with `--lg-*` tokens, never override component CSS.
2. **Theme everything globally.** No hardcoded colors/sizes in components. All visual values flow from `src/theme/tokens.css` + ThemeProvider. Theme Studio drawer exposes global settings (theme mode, accent, glass intensity, corner shape, sounds, language).
3. **Bilingual by design.** All strings via i18n dictionaries (`src/i18n/`). Default fa (RTL), en (LTR). Logical CSS properties only. Persian digits via `Intl.NumberFormat("fa-IR")`. Zero letter-spacing on Persian text.
4. **Sounds are engineered.** One SoundEngine (`src/sound/`), slots: click, hover, toggle, open, close, transition, success, error. Synth by default; if `public/sounds/<slot>.(webm|mp3|ogg|wav)` exists, the file plays instead. Respect the effects toggle + autoplay policy (init on first user gesture).
5. **Never invent facts.** No fake stats, testimonials, claims, or a fake eNamad badge. Real data only (phones, address, eNamad ID 8442487, product حامی حضور → https://hg.hami87.com).
6. **Anti-slop always on.** unslop rules: no purple gradients, no glow, no gradient text, no emoji icons (lucide only), 4px spacing grid, 400–600 type weights, one accent, quiet chrome.
7. **localhost:1819.** Dev server AND production preview both on port 1819.
8. **Update memory.** After every milestone, update `06-PROGRESS.md` (and touched files). The master prompt stays accurate.

## How to run
```bash
npm install        # first time
npm run dev        # dev server → http://localhost:1819
npm run build      # production build (must be clean, zero TS errors)
npm run preview    # serves production build → http://localhost:1819
```

## Environment facts
- Working dir: `C:\Users\MahdiPlay\Documents\Projects\Hami Website`
- Platform: Windows (Git Bash). Node via npm.
- Original live site: https://hami87.com (Persian, RTL, Cloudflare stack).
