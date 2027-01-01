# 07 — DECISIONS LOG (every choice + reason)

| # | Date | Decision | Reason |
| --- | --- | --- | --- |
| D1 | 2026-12-30 | Stack: Vite + React 19 + TS + glisse + react-router-dom + motion | User: "not an html file, ready to ship on localhost:1819". glisse is React-only (Liquid Glass). Router for the original's 13 routes. motion for scroll reveals. |
| D2 | 2026-12-30 | Languages fa (default, RTL) + en (LTR) | User picked «فارسی + English». Original is Persian-only; en is a faithful rendering, no invented facts. |
| D3 | 2026-12-30 | Theme default: **follow system** | User picked it. Manual override in Theme Studio (system/light/dark). Both themes fully designed. |
| D4 | 2026-12-30 | Accent: **amber/copper** `#e8a33d` dark / `#b06f14` light on graphite | User delegated. Matches reference dashboard's orange chart accents; control-room character; avoids slop purple/blue. Teal/steel kept as selectable accents (extensible). |
| D5 | 2026-12-30 | Sound: Web Audio synth engine + file slots | User picked "Both". Synth = tiny, engineered, tunable; `public/sounds/<slot>.*` overrides per slot. |
| D6 | 2026-12-30 | Fonts: Vazirmatn Variable (fa+en) + IBM Plex Mono (figures) | unslop rtl.md "Persian first: Vazirmatn"; one family keeps mixed fa/en text one texture; mono for instrument-grade figures. Self-hosted via @fontsource (offline). |
| D7 | 2026-12-30 | Home section order preserved exactly from original | unslop law: keep sections and order; rebuild changes visual language only. |
| D8 | 2026-12-30 | Hero = "Hami Console" glass dashboard with REAL facts only | User's dashboard references; unslop law: no invented data. Real counts: 3 specialties, 4 service lines, flagship product حامی حضور, 4 process steps, real contact. |
| D9 | 2026-12-30 | Signature motif: animated trace line (map/route world) | Direction "control-room world"; appears in hero canvas + progress rail; single allowed ambient motion, pausable via effects toggle. |
| D10 | 2026-12-30 | Contact form = validate + local success; endpoint slot `VITE_CONTACT_ENDPOINT` | Original posts to Cloudflare Worker/D1 — backend out of scope locally; documented, no fake submit. |
| D11 | 2026-12-30 | eNamad = real external text link (ID 8442487), no fake badge image | Content law: never invent trust artifacts. |
| D12 | 2026-12-30 | Effects toggle mirrors original «پخش جلوه‌ها» → controls sounds + ambient motion | Faithfulness to original behavior + user's sound-on/off requirement. |
| D13 | 2026-12-30 | FAQ accordion + blog/faq accordions custom-built on Glass | glisse has no Accordion component (documented); build minimal on Glass with motion. |
| D14 | 2026-12-30 | AI memory in `ai-memory/` with numbered files + master prompt indexing | User requirement: separate files for progress/plans/strings/settings/rules, master prompt addresses all. |
| D15 | 2027-01-01 | Latin digits in every language (Persian digits removed) | User: "i dont like persian Numbers at all make them english even on Persian". |
| D16 | 2027-01-01 | One global font via `--font-ui` (one-line switch); no mono font; bolder weights 450–660 | User: "global Font not per string… changed by a single line… more bolder like Graphik or Vazirmatn". |
| D17 | 2027-01-01 | Palettes v2: light = porcelain/ink/warm copper; dark = cooler graphite | User disliked the old light palette and part of dark ("Re design the Color Pallette of the light theme and some of dark"). |
| D18 | 2027-01-01 | Replaced the hero travelling glow with a pointer-following light under the glass + static trace, desktop-only trace | User: "Glowing Effect… not looking good especially on smaller Displays… replace it with a Beautiful Effect optimized for phones". |
| D19 | 2027-01-01 | Quality tiers auto/full/lite + auto-downgrade on low fps + diagnostics status bar | User: app slow on phones (S24); asked for lighter version on weak devices with user choice + a debugger/status bar on Android and Windows. Effects are made cheaper, never removed (rule R13). |
| D20 | 2027-01-01 | Interactive glass cards, matched card grids, unified Solutions stage card | User: cards looked like plain colored cards; sizes/alignment "like a slop"; fifth section wanted unified. |
| D21 | 2027-01-01 | Motion set: page transitions, tab-panel transitions, count-up, scroll progress, nav condense | User: "more and smoother transitions and effects… interactive and touch and hover responsive". |
| D22 | 2027-01-01 | Theme Studio gear always visible on mobile; Studio open deferred a tick | User: Studio would not open on real phones (Edge dev panel, Android, iOS); glisse Menu unreliable on touch; gear path avoids it. |
