# 02 — ORIGINAL SITE: Hami87.com (crawled 2026-12-30)

> Source of truth for the original site's structure, content and behavior. The rebuild keeps section order and facts, changes only the visual language (→ Liquid Glass).

## Identity
- Name: **استودیو حامی** / STUDIOHAMI (Studio Hami)
- Tagline: TECHNOLOGY MEETS CREATIVITY
- Base: Yazd, Iran — Na'l Esbi (نعل اسبی) Square, next to Heydari Pharmacy — serves businesses nationwide
- Phones: 0913-687-5687, 0913-683-2683, landline 035-38303103 (messenger links per number: WhatsApp/Telegram/Eitaa)
- eNamad trust seal: ID **8442487** → https://trustseal.enamad.ir (real, keep the real external link)
- © 2026 استودیو حامی
- Flagship product: **حامی حضور / HAMI HOZOUR** — online employee attendance system (GPS check-in, shift & mission management, reports, PWA) → https://hg.hami87.com
- Original stack: Cloudflare (D1 storage, Turnstile on form) — the original contact form posts to a Cloudflare Worker. **Backend hookup is out of scope locally; the rebuild's form validates and shows a local success state, with the endpoint slot documented in 04-SETTINGS.md.**
- Original behaviors worth mirroring: skip link ("رفتن به محتوای اصلی"), effects toggle ("پخش جلوه‌ها"), back-to-top ("بازگشت به بالا ↑"), FAQ accordions ("+"), solutions tab slider ("01 / 03").

## Routes
| Route | Page |
| --- | --- |
| `/` | Home (10 sections, see below) |
| `/services` | Services index — intro + 6 service sections + portfolio CTA |
| `/services/web-design` | Corporate website design |
| `/services/custom-software` | Custom software & web apps |
| `/services/web-software` | (linked from home specialties card 02) |
| `/services/ai` | AI services (assistant→automation) |
| `/services/ai-agents` | AI agent design |
| `/services/content` | Digital content & social media |
| `/projects` | Products & projects |
| `/blog` | Blog index (4 posts) |
| `/blog/website-design-checklist` | Post: قبل از سفارش طراحی سایت چه چیزهایی را مشخص کنیم؟ |
| `/blog/custom-software-vs-ready-made` | Post: نرم‌افزار اختصاصی یا آماده |
| `/privacy` | Privacy policy (6 sections) |

## Home page — exact section order (rebuild preserves this)
1. **Hero** — headline: طراحی سایت، نرم‌افزار اختصاصی و ایجنت‌های هوش مصنوعی; sub: استودیو حامی با دفتر مرکزی در یزد… full cycle از تحلیل نیاز تا ساخت و پشتیبانی توافقی. Buttons: «با خدمات ما آشنا شوید» (/services), «محصولات و پروژه‌های ما» (/projects). Decorative: AI / DEVELOPMENT, TECHNOLOGY × CREATIVITY, footer strip WEB / SOFTWARE / AI / CONTENT, «بیشتر درباره حامی ↓»
2. **Specialties (۰۱)** — «ما دقیقاً چه کار می‌کنیم؟» — 01 AI Agents & Automation، 02 Web & Software، 03 Content & Social (cards with links)
3. **Services grid** — «برای کسب‌وکار شما چه می‌سازیم؟» — 4 cards: web design / custom software / AI / AI agents
4. **About (۰۲)** — «فکر خلاق. اجرای دقیق.» — problem-first approach, phased delivery, clear support terms. Link /projects
5. **Solutions (۰۳)** — «فناوری وقتی ارزش دارد که مسئله‌ای را حل کند.» — tabs: factories/industries، companies، idea owners; slider 01/03; examples: doc-search assistant, dashboards, industrial product sites. CTA #contact
6. **Process (۰۴)** — «شفاف شروع می‌کنیم. با هم پیش می‌رویم.» — 4 steps: درک مسئله → طراحی مسیر → ساخت و بازخورد → تحویل و پشتیبانی
7. **FAQ** — accordion: cost/timing after needs review; no full plan needed to start; single services OK; samples at /projects; support level defined in proposal
8. **Blog** — «قبل از سفارش، آگاهانه تصمیم بگیرید» — 2 post cards + /blog
9. **Contact (۰۵)** — «چالش بعدی شما، پروژه بعدی ما.» — phones + messengers + address; form: name, business name (optional), phone/email, service dropdown (AI / web+software / content / consulting), project description, privacy consent (/privacy), submit
10. **Footer** — contact repeat, link columns, eNamad, ©, effects toggle, back-to-top

## Service pages pattern (all follow it)
Hero (H1 + intro + consult button) → «چه راهکارهایی قابل بررسی است؟» (3–4 solution blocks) → «مسیر اجرای پروژه» (4 bullets + cost note) → FAQ (2–3) → «بیشتر بدانید» (blog links where relevant) → «مسیرهای مرتبط» (sibling service links) → CTA «مسئله شما چیست؟» → footer.

## Blog posts pattern
Breadcrumb → title + subtitle → ~6 numbered H2 sections each with a paragraph → related CTA block → footer.

## Re-crawl instructions (if content drifts)
WebFetch each route with an exhaustive-extraction prompt (same method used 2026-12-30). Pages: the 13 routes above. Save into 03-STRINGS.md. Do not scrape images/assets — text and structure only.
