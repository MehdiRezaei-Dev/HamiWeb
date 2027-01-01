# Studio Hami — Liquid Glass Rebuild (Beta 0.7.5)

A from-scratch rebuild of [Hami87.com](https://hami87.com) ("استودیو حامی" / Studio Hami) in **Apple Liquid Glass**, styled after dark control-room dashboards. Continuous scrollytelling, bilingual **فارسی (RTL) + English (LTR)**, dark/light/system themes, engineered sound effects, a global Theme Studio, quality tiers for weak devices, and a built-in diagnostics status bar.

## Run

```bash
npm install
npm run dev        # http://localhost:1819 (also on the LAN)
npm run build      # production build
npm run preview    # serves the build → http://localhost:1819
```

Other devices on the same Wi-Fi: `http://<PC-IP>:1819` (e.g. http://192.168.1.103:1819). Windows Firewall must allow Node for inbound connections.

## Stack

- **Vite + React 19 + TypeScript** (port 1819 for dev and preview)
- **glisse** — Apple Liquid Glass components
- **motion** — page/element transitions, count-ups
- **react-router-dom** — the 13 routes of the original site
- **Vazirmatn Variable** — the one global font (`--font-ui` in `src/theme/tokens.css`; changing that single line changes every string on the site)

## Highlights

- **Theme Studio** (gear in the nav): appearance system/light/dark, three accents, glass intensity, corner shape, sound effects + volume, language, visual quality (auto/full/lite), status bar. Everything persists.
- **Quality tiers**: `auto` reads the device (memory, cores, network, Data Saver) and watches the frame rate; a struggling device drops to the lite tier — the glass keeps its frost and lit rim and only skips the heavy refraction.
- **Diagnostics bar** (bottom corner): fps, frame time, slow frames, heap, cores, network, screen, glass count, error log, copy report.
- **Sound engine**: Web Audio synthesis with per-slot sample override — drop `public/sounds/<slot>.mp3` and it replaces the synth voice for that slot (click, hover, toggle, open, close, transition, success, error, switch).
- **AI memory**: `ai-memory/` holds the project's rules (R1–R17), crawled content, strings, settings, plan, progress and decisions — `ai-memory/00-MASTER-PROMPT.md` is the entry point for any AI continuing this work.

## Structure

```
src/
├─ theme/       tokens.css (the design tokens), accents.css, ThemeProvider
├─ i18n/        language state, dir switching, Latin-digit formatting
├─ sound/       SoundEngine (synth + file slots), useSound
├─ perf/        FPS monitor, error capture, device signals, quality verdict
├─ content/     all strings as {fa, en} pairs, typed per page
├─ components/  glass primitives, terrain backdrop, pointer light, diagnostics…
└─ pages/       Home, Services ×7, Projects, Blog ×5, Privacy, NotFound
```

© 2026 استودیو حامی — content faithful to the original site; rebuilt interface only.
