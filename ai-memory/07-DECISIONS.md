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
