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

## R3 — Multi-lingual
- **فارسی default, RTL.** English second, LTR. Both fully designed, not translated-afterthoughts.
- Add languages by adding one dictionary file + one line of config. Nothing else may change.
- RTL law (unslop rtl.md): `dir`/`lang` on `<html>`, logical properties everywhere (`ms-*`/`me-*`/`ps-*`/`pe-*`/`start-*`/`end-*`), whole screen mirrors, directional icons flip (icons of real objects don't), `<bdi>` around Latin/numbers inside Persian, phone/email inputs `dir="ltr"`, Persian digits ۰-۹ via `Intl.NumberFormat("fa-IR")`, zero letter-spacing on Persian, no italic, line-height 1.6–1.8 body.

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
