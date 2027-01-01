# MASTER PROMPT — Hami Website (Liquid Glass Rebuild) · Beta 0.7.5

> **READ THIS FILE FIRST.** This is the single entry point for any AI (or human) continuing this project.
> Last updated 2027-01-01 for **Beta 0.7.5**. Every fact, rule and setting lives in the files below — this file indexes them and states the non-negotiable rules.

## Project in one paragraph
Rebuild of **Hami87.com** ("استودیو حامی" / Studio Hami — a Yazd, Iran studio building websites, custom software, AI & AI agents, and digital content) as a premium **Apple Liquid Glass** web app styled after dark control-room dashboards, continuous-scrollytelling, bilingual **فارسی (default, RTL) + English (LTR)**, dark/light/system themes, engineered sound effects, a global Theme Studio, **quality tiers (auto/full/lite)** and a **diagnostics status bar**. Delivered as a **ready-to-ship Vite + React + TypeScript app at http://localhost:1819** (LAN: http://192.168.1.103:1819) — never a single HTML file.

## Memory map — read in this order
| File | What it holds |
| --- | --- |
| `01-RULES.md` | The user's standing rules R1–R17. **Binding.** Highlights: R11 one global font (`--font-ui`, one-line switch, weights only elsewhere) · R12 glass must show the terrain through it · R13 quality tiers, never delete effects, make them cheaper · R14 diagnostics bar · R16 versions are named by the user (`package.json` → `__APP_VERSION__`) · R17 glisse RTL defect fixes (slider mirror, `Segmented` wrapper, avoid glisse `Menu` on touch — Studio gear always visible). |
| `02-ORIGINAL-SITE.md` | Everything crawled from the live Hami87.com: routes, section order, phones, eNamad ID 8442487, product حامی حضور → hg.hami87.com. |
| `03-STRINGS.md` | ALL extracted strings (fa + en) for every page. |
| `04-SETTINGS.md` | Token tables v2 (palettes, font line, blur, radii), settings table (incl. `quality`, `diagnostics`), perf architecture, glisse fixes. |
| `05-PLAN.md` | Architecture and the phase roadmap. |
| `06-PROGRESS.md` | DONE / IN PROGRESS / WHAT'S AHEAD + changelog. Currently: Beta 0.7.5 verified; GitHub push to `Mehdirezaei-dev/HamiWeb` next. |
| `07-DECISIONS.md` | Every decision with its reason (D1–D22). Do not silently overturn. |

## Non-negotiable rules (summary)
1. **Liquid Glass or nothing** — glisse library; glass over a marked backdrop (`data-glisse-backdrop`); `--lg-*` tokens only, never override component CSS; `variant="filled"` = primary action only.
2. **One global font** — `--font-ui` in `src/theme/tokens.css` is the only place a family is named. Elements choose size/weight only.
3. **Theme everything globally** — tokens.css + ThemeProvider + Theme Studio drawer; `data-theme/-accent/-glass/-corner/-effects/-tier` on `<html>`; localStorage `hami.settings.v1`.
4. **Bilingual** — fa default RTL, en LTR; strings as `{fa,en}` in `src/content/`; logical CSS properties; **Latin digits always** (`fmt()`).
5. **Sounds engineered** — one SoundEngine, synth + file slots (`public/sounds/<slot>.*`), effects toggle gates sounds + ambient motion.
6. **Never invent facts** — real phones, address, eNamad 8442487, حامی حضور link only; the contact form is an honest WhatsApp/clipboard handoff (no backend; slot `VITE_CONTACT_ENDPOINT`).
7. **Anti-slop** — unslop rules: 4px grid, one accent, no gradient/glow/emoji/hype; lucide icons 16px.
8. **Performance law** — effects made cheaper, never deleted; lite tier keeps frost + rim; no full-screen canvas animation under glass.
9. **localhost:1819** — dev and preview both on 1819, `host: true` for LAN.
10. **Update memory** at every milestone, and bump the version only when the user names one.

## How to run
```bash
npm install        # first time
npm run dev        # dev server → http://localhost:1819 (LAN too, host: true)
npm run build      # production build (must be clean, zero TS errors)
npm run preview    # serves production build → http://localhost:1819 (LAN too)
```

## Environment facts
- Working dir: `C:\Users\MahdiPlay\Documents\Projects\Hami Website`; Windows, Git Bash; Node 26, npm 11.
- Stack versions: react 19.3, glisse 1.0.4, motion 15, react-router-dom 7, vite 7 (rolldown), Vazirmatn Variable via @fontsource.
- GitHub target: `github.com/Mehdirezaei-dev/HamiWeb`.
- Windows Firewall may need Node allowed for inbound 1819 on the LAN.
