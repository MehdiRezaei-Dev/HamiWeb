# 04 — SETTINGS (tokens, theme, sound, i18n, env)

> The configuration record. The runtime source of truth is the code (`src/theme/tokens.css`, ThemeProvider, SoundEngine, i18n). This file documents the design and the extension recipes.

## Environment
- Working dir: `C:\Users\MahdiPlay\Documents\Projects\Hami Website` (Windows, Git Bash)
- Port: **1819** (dev + preview) — set in `vite.config.ts` (`server.port`, `preview.port`)
- Stack: Vite + React 19 + TypeScript · glisse · react-router-dom · motion · @fontsource-variable/vazirmatn · IBM Plex Mono (@fontsource)
- Original site backend (Cloudflare Worker + D1 + Turnstile) is NOT part of the local rebuild. Contact form: validate → local success state. Endpoint slot: `VITE_CONTACT_ENDPOINT` env var, empty by default; if set, form POSTs JSON there.

## Design tokens (tokens.css)
- **Direction:** control-room console. Graphite chrome, amber accent, instrument-grade data.
- **Neutral ramp (dark, default surfaces):** bg `#101113` · raised `#17181b` · raised-2 `#1d1f23` · hairline `rgb(255 255 255 / 8%)` · text-primary `#ecebe8` · text-secondary `#a8a7a2` · text-muted `#73726e`
- **Neutral ramp (light):** bg `#f4f3f0` · raised `#fbfaf8` · hairline `rgb(20 20 18 / 10%)` · text `#1c1c1a` / `#5c5b57` / `#8b8a85`
- **Accent (amber/copper):** dark theme `#e8a33d` (on-accent text `#1c1408`) · light theme `#b06f14` (on-accent `#fff`) — accent must reach 4.5:1 contrast where text sits on it; darker shade `#8a5a10` for accent-as-text on light.
- **Status (toned, semantic only):** ok `#5ea97a` · warn `#e8a33d` · err `#d4685d` · info `#7aa2b8`
- **Type:** Vazirmatn Variable (fa + en interface; one family keeps mixed text one texture) · IBM Plex Mono for figures/labels/meta (tabular-nums). Body 16–17px fa (fa reads smaller, 15–17 rule), line-height 1.7 body / 1.35 headings (fa needs 1.3–1.4 headings), letter-spacing 0 on Persian always.
- **Spacing:** 4px grid. Page edges 24–32, cards 20–24, compact panels 16. Control radii 8–10, cards 12–16, panels 14–20; nested radius = outer − padding, ≥4.
- **Motion:** one easing `cubic-bezier(0.22, 1, 0.36, 1)` (settle) + linear for traces. Durations: 120ms feedback, 240ms enter, 420ms scene. Entrance: fade + rise 12px with 40ms stagger, once. No bounce, no looping idle motion (the hero canvas trace is the single allowed ambient motion — subtle and pausable via effects toggle).
- **Glisse wiring:** ThemeProvider sets `data-theme` (system resolves via matchMedia), `--lg-fill` (accent), `--lg-foreground`, `--lg-glass` tint per theme, `--lg-blur` (glass intensity setting, default 2), `--lg-corner-shape` (round|squircle setting), `--lg-on/--lg-off` for switches. Backdrop layers carry `data-glisse-backdrop`.

## Theme settings state (persisted `localStorage` key `hami.settings.v1`)
| Key | Values | Default |
| --- | --- | --- |
| `themeMode` | `system` \| `light` \| `dark` | `system` |
| `accent` | token id: `amber` (default) \| `teal` \| `steel` (extensible) | `amber` |
| `glassIntensity` | 0–3 (off, subtle, standard, deep → maps to `--lg-blur` 0/2/4/8 + tint alpha) | `standard` |
| `cornerShape` | `round` \| `squircle` | `round` |
| `effects` | on/off (sounds + ambient motion; mirrors original «پخش جلوه‌ها») | on |
| `volume` | 0–1 | 0.6 |
| `lang` | `fa` \| `en` | `fa` |

## Sound engine (src/sound/)
- One `SoundEngine` singleton + `useSound()` hook. Web Audio. Init/resume on first user gesture. Master gain = `volume`. Disabled when `effects` off. Ducking: overlapping events reduce gain; hover ticks capped rate (≥80ms apart).
- Slot map (interaction → sound):
  - `click` — button/nav press: soft pop, 40ms filtered triangle + noise tick
  - `hover` — card/link hover: 2ms high tick, very quiet
  - `toggle` — switch/segmented change: thock (sine drop 320→180Hz)
  - `open` / `close` — drawer/sheet/dialog: filtered noise swish up/down
  - `transition` — section enter (scroll milestones): low whoosh, quiet
  - `success` — form valid submit: two-note chime (E5→B5)
  - `error` — validation fail: low buzz 110Hz, short
  - `backdrop` — theme/language switch: subtle glass chime
- **File slots:** if `public/sounds/<slot>.(webm|mp3|ogg|wav)` exists it is fetched and played instead of the synth for that slot. Folder starts empty.

## i18n (src/i18n/)
- `fa.ts` (default, RTL), `en.ts`. One dictionary object per page + shared. Keys are page-scoped (`home.hero.title`).
- `I18nProvider` sets `<html lang dir>` (fa→rtl, en→ltr), exposes `t(key)`, `lang`, `setLang`, `formatNumber(n)` (fa: `Intl.NumberFormat("fa-IR")` → ۰-۹; en: `en-US`), `bdi()` helper for mixed runs.
- Adding a language: add `<lang>.ts` + one entry in `LANGUAGES` config (name, dir, numberingSystem). Nothing else changes.
- Phone/email inputs: `dir="ltr"`, `text-align: end`.

## Brand constants
- eNamad link: `https://trustseal.enamad.ir/?id=8442487&Code=8442487` (text badge, no fake image)
- Product link: https://hg.hami87.com (حامی حضور)
- Phones as `tel:` links: `tel:+989136875687`, `tel:+989136832683`, `tel:+983538303103`
- Messenger links per number: WhatsApp / Telegram / Eitaa (Eitaa needs saved contact — keep as plain text note or link to eitaa profile if found; original noted this caveat)
