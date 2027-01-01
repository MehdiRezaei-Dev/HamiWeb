# 01 — STANDING RULES (set by the user, binding)

> These rules came directly from the user on 2026-12-30. They override any general habit. If a new task conflicts, surface the conflict; do not silently break a rule.

## R1 — Design language: Liquid Glass (glisse)
- The whole site uses the **glisse** React library — real Liquid Glass (Apple iOS 26 / macOS Tahoe material), not CSS `backdrop-filter` knockoffs.
- Read `C:\Users\MahdiPlay\.agents\skills\glisse\SKILL.md` before touching UI. Key laws:
  - Glass needs a backdrop: mark `data-glisse-backdrop` on what sits behind glass.
  - Use glisse components first (`Button`, `Switch`, `SegmentedControl`, `Toolbar`, `Sheet`, `Dialog`, `Modal`, `Select`, `Slider`, `Input`, `ScrollArea`…); raw `Glass` only for surfaces no component covers.
  - Handlers are `onValueChange` / `onCheckedChange` / `onOpenChange` (no `onChange`).
  - Theme with `--lg-*` custom properties; never override glisse component CSS; no `dark:` overrides (use `data-theme`).
  - `variant="filled"` = primary action only. `variant="clear"` only over pictures/video.
  - Overlays stack themselves — never z-index or portal them.
  - Accessibility: `aria-label` on every control without visible text; Dialog/Modal need titles; glisse handles reduced-motion/transparency itself.

## R2 — Global theme system ("every component has global settings")
- One token layer (`src/theme/tokens.css`) + one ThemeProvider. Components consume tokens, never raw values.
- Theme switching: **system / light / dark** (user chose "follow system" default) + accent choice + glass intensity + corner shape (round/squircle) + effects (sounds/motion) + language. All persisted in `localStorage`, all exposed in the **Theme Studio** drawer.
- Architecture must make adding more themes/accents/languages trivial ("for adding more of the same") — see 04-SETTINGS.md for the extension recipe.

## R3 — Multi-lingual (amended 2027-01-01)
- **فارسی default, RTL.** English second, LTR. Both fully designed, not translated-afterthoughts.
- Add languages by adding one dictionary file + one line of config. Nothing else may change.
- RTL law (unslop rtl.md): `dir`/`lang` on `<html>`, logical properties everywhere (`ms-*`/`me-*`/`ps-*`/`pe-*`/`start-*`/`end-*`), whole screen mirrors, directional icons flip (icons of real objects don't), `<bdi>` around Latin/numbers inside Persian, phone/email inputs `dir="ltr"`, zero letter-spacing on Persian, no italic, line-height 1.6–1.8 body.
- **Digits are always Latin 0–9, in every language — the user does not want Persian digits.** All figures go through `useI18n().fmt()`.

## R4 — Sound design
- "Fully engineered and relevant" sound effects: clicks and more, mapped to interaction meaning.
- Synth engine (Web Audio) **and** sample slots — `public/sounds/<slot>.*` overrides the synth for that slot.
- One master toggle (the effects toggle, mirroring the original site's "پخش جلوه‌ها") + volume in Theme Studio. Init on first user gesture. Never autoplay before interaction.

## R5 — Look & references
- Reference: dark control-room dashboards (rondesignlab Instagram posts the user sent — traffic-management dashboard with map, glassy stat panels, tab bars, big figures).
- "A website that you scroll and it continues" — continuous scrollytelling on the home page.
- Premium, eye-catching, but through craft (glass + data + light), not slop.

## R6 — Anti-slop gate (unslop + antislop skills)
- No purple/blue gradients, no gradient text, no glows, no colored shadows, no blobs/orbs, no emoji as icons, no "New ✨"/"AI-powered" badges, no exclamation marks, no hype words (Persian ones too: ثوري، سحري، مدعوم بالذكاء الاصطناعي…), no unverified claims, no uppercase tracked labels, no letter-spacing on Arabic script, 4px grid, weights 400–600, one accent, lucide icons at one size/stroke, tabular-nums, nested radii add up.
- Lucide icon set everywhere (stroke 1.5, 16px inline).

## R7 — Content law
- Content/structure/order faithful to the crawled original (02-ORIGINAL-SITE.md, 03-STRINGS.md).
- Never invent numbers, clients, testimonials, prices. Keep real contact data, real eNamad link, real product link.
- English copy is a faithful, calm rendering of the Persian meaning — same facts, no marketing inflation.

## R8 — Delivery law
- **Not a single HTML file.** A real Vite + React + TS app. Ready to ship. Served at **http://localhost:1819**.
- `npm run build` must pass with zero TS errors before "done" is claimed.
- Fix spacing/positioning bugs rather than shipping around them ("fix spacing element miss positioning").

## R9 — Memory law
- `ai-memory/` is the project's brain. Master prompt = `00-MASTER-PROMPT.md` must always address every other memory file.
- Progress (`06-PROGRESS.md`) updated at every milestone: what's done, exactly what's ahead.
- Decisions (`07-DECISIONS.md`) log every choice with reason. Strings/settings changes update 03/04.

## R10 — Process skills the user named
- Plan with **grill-me** questioning before big moves; build with **ponytail** discipline (smallest complete change, no over-engineering); polish with **unslop/antislop(+copy/human/pixel/layoutmobile/code)**; EGM (elephant-goldfish) review checklist at the end. Use browser automation (browser-use / web-gui-tester) for visual verification instead of trusting code alone.

## R11 — One global font (2027-01-01)
- The whole site uses ONE font family, set in exactly one line: `--font-ui` in `src/theme/tokens.css`. Changing that line changes every string on the site.
- Elements may choose only **size and weight** (tokens: `--text-*`, `--weight-*`). No component, page or string ever sets a `font-family`; there is no second (mono) font.
- Weights are bold-leaning, in the manner of Graphik/Vazirmatn Medium–Semibold: body 450, medium 530, semibold 620, display 660.

## R12 — Liquid glass must look like glass (2027-01-01)
- Cards and panels are glisse `Glass` / `interactive Glass` with a light tint (`--lg-glass` ≤ ~40% dark / ~60% light) so the terrain shows through. Never opaque "colored cards with text on top".
- Something must always be behind the glass: the terrain canvas (`data-glisse-backdrop`) and, in the full tier, the pointer light.
- Card grids are matched sets (`.card-grid-2`, `.card-grid-3`): equal heights, equal padding, never a ragged last row.

## R13 — Performance & quality tiers (2027-01-01)
- Visual effects are never deleted to gain speed; they are made cheaper. `quality`: `auto` | `full` | `lite`, default `auto`.
- `auto` = static verdict from the device (memory ≤ 2 GB, ≤ 4 cores, 2g, Data Saver → lite) **and** a runtime check: fps < 38 for 3 s within the first 40 s after load → lite for the rest of the visit.
- `lite` = `data-glisse-refraction="off"` (keeps frost + lit rim, drops the SVG bending), lighter blur, no ambient layers (pointer light, trace), terrain budget 0.7 MP instead of 1.6 MP.
- Never animate a full-screen canvas under glass — it forces every glass over it to re-filter each frame. Ambient motion = transforms on small composited layers, only while moving.

## R14 — Diagnostics status bar (2027-01-01)
- Always available on every device: a glass pill (fps · tier) opening a panel with frame time, slow frames, heap, cores, memory, network, screen, glass count, the quality switch with its reason, and captured errors (window.onerror + unhandled rejections) with Copy report. Toggled by `settings.diagnostics` (on during Beta).

## R15 — Motion (2027-01-01)
- Page transitions (fade + rise), tab-panel transitions, count-up figures, scroll-progress hairline, nav condensing after scroll, interactive glass on cards (press/touch/hover). One easing curve for all of it (`--ease-settle`).

## R16 — Version naming (2027-01-01)
- Releases are named by the user ("Beta 0.7.5"). `package.json` `version` is the single source; Vite exposes it as `__APP_VERSION__`; the status bar and Theme Studio show it. Bump only when the user names a new version.

## R17 — glisse 1.0.4 RTL defects and their standing fixes (2027-01-01)
- Slider thumb uses a physical `left`; mirrored in CSS: `[dir="rtl"] .lg-slider-thumb { left: auto; right: calc((100% - 36px) * var(--lg-progress) - 12px); }`.
- SegmentedControl's thumb is an inline left-to-right translateX; `components/Segmented.tsx` wraps it `dir="ltr"` with reversed items on RTL pages. Always use `<Segmented>`, never glisse's `SegmentedControl` directly.
- glisse `Menu` is unreliable on real touch devices: the Theme Studio gear is therefore always visible in the nav, also below 860px. The Studio opens deferred by a tick (`setTimeout 0`) so a menu press cannot close the sheet it opened.
