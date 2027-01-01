// Home — the continuous page. The original's section order is kept
// (hero → specialties → services → work → about → solutions → process →
// FAQ → journal → contact); 0.10 gives the hero its sticky scroll scene
// with the 3D brand mark and floating site mockups, a facts strip, and
// the interactive work cards — everything still glass over the terrain.

import { lazy, Suspense, useEffect, useRef, useState, type ReactElement } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Glass, Button, Input, Select, Checkbox, Dialog } from "glisse";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  CircleCheck,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../theme/ThemeProvider";
import { useSound } from "../sound/useSound";
import { usePageTitle } from "../lib/usePageTitle";
import { useTehranClock } from "../lib/useTehranClock";
import { useWebGL } from "../lib/useWebGL";
import { SectionShell } from "../components/SectionShell";
import { Reveal } from "../components/Reveal";
import { TraceCanvas } from "../components/TraceCanvas";
import { FAQAccordion } from "../components/FAQAccordion";
import { GlassCard, GlassPanel } from "../components/GlassCard";
import { Segmented } from "../components/Segmented";
import { StatsStrip } from "../components/StatsStrip";
import { MockupWindow } from "../components/MockupWindow";
import { ProjectCard, SceneAttendance, SceneDashboard, SceneSite, type ProjectCardData } from "../components/ProjectCard";
import { BrandObjectCss } from "../components/BrandObjectCss";
import {
  ArtSpecialties,
  ArtSolutions,
  ArtProcess,
  ArtJournal,
  ArtContact,
} from "../components/SectionArt";
import { ForwardIcon, SERVICE_ICONS } from "../components/icons";
import { titles, heroDeco, studio, phones, messengers, form, misc } from "../content/shared";
import {
  homeHero,
  heroV2,
  specialties,
  servicesGrid,
  work,
  workCards,
  about,
  solutions,
  process,
  homeFaq,
  blogTeaser,
  contact,
} from "../content/home";
import { services } from "../content/services";
import { blogPosts } from "../content/blog";

const EASE = [0.22, 1, 0.36, 1] as const;

// The 3D mark loads in its own chunk; the CSS twin covers the first paint,
// the lite tier and WebGL-less devices.
const BrandObject3D = lazy(() =>
  import("../components/BrandObject3D").then((m) => ({ default: m.BrandObject3D })),
);

function BrandMark() {
  const { tier } = useTheme();
  const webgl = useWebGL();
  const show3D = tier === "full" && webgl;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!show3D) return;
    let alive = true;
    void import("../components/BrandObject3D")
      .then(() => alive && setReady(true))
      .catch(() => alive && setReady(false));
    return () => {
      alive = false;
    };
  }, [show3D]);

  if (show3D && ready)
    return (
      <Suspense fallback={null}>
        <BrandObject3D className="brand-object" />
      </Suspense>
    );
  return <BrandObjectCss className="brand-object brand-object-css" />;
}

export function Home() {
  usePageTitle(titles.home);

  return (
    <>
      <Hero />
      <StatsStrip />
      <Specialties />
      <ServicesGrid />
      <Work />
      <About />
      <Solutions />
      <Process />
      <Faq />
      <BlogTeaser />
      <Contact />
    </>
  );
}

/* ---------- Hero: sticky scene, spread by scroll ---------- */

function Hero() {
  const { loc, lang, fmt } = useI18n();
  const { play } = useSound();
  const navigate = useNavigate();
  const track = useRef<HTMLElement>(null);
  const clock = useTehranClock(false);

  // The first screen holds for two screens of scroll: the copy hands over
  // to three reveal cards — what the studio actually makes — while the
  // scene spreads behind them. Transforms and opacity only.
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0.1, 0.5], [0, -80]);
  const copyOpacity = useTransform(scrollYProgress, [0.1, 0.45], [1, 0]);
  const copyPointer = useTransform(copyOpacity, (v) => (v > 0.5 ? ("auto" as const) : ("none" as const)));
  const objectY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const objectRotate = useTransform(scrollYProgress, [0, 1], [0, lang === "fa" ? -14 : 14]);
  const m1 = useTransform(scrollYProgress, [0, 1], [0, lang === "fa" ? 90 : -90]);
  const m2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const m3 = useTransform(scrollYProgress, [0, 1], [0, lang === "fa" ? -50 : 50]);
  const revealsOpacity = useTransform(scrollYProgress, [0.4, 0.62], [0, 1]);
  const revealsY = useTransform(scrollYProgress, [0.4, 0.62], [44, 0]);
  const revealsPointer = useTransform(revealsOpacity, (v) => (v > 0.5 ? ("auto" as const) : ("none" as const)));

  return (
    <section id="hero" className="hero-track" ref={track}>
      <div className="hero-sticky">
        <TraceCanvas className="hero-canvas ambient" />
        <div className="content hero-stage">
          <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity, pointerEvents: copyPointer }}>
            <span className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              {loc(heroV2.pill)}
            </span>
            <h1 className="hero-title">
              {loc(heroV2.titleRest)}{" "}
              <span className="hero-accent">
                {loc(heroV2.titleAccent)}
                <svg className="hero-underline" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9 C 30 3, 90 3, 118 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="hero-lead">{loc(heroV2.lead)}</p>
            <div className="hero-actions">
              <Button variant="filled" size="lg" onClick={() => navigate("/services")}>
                {loc(homeHero.primary)}
              </Button>
              <Button size="lg" onClick={() => navigate("/projects")}>
                {loc(homeHero.secondary)}
              </Button>
            </div>
          </motion.div>

          <div className="hero-visual">
            <motion.div className="hero-object" style={{ y: objectY, rotate: objectRotate }}>
              <BrandMark />
            </motion.div>
            <motion.div className="hero-mockup hero-mockup-1" style={{ y: m1 }} aria-hidden="true">
              <MockupWindow scene="analytics" />
            </motion.div>
            <motion.div className="hero-mockup hero-mockup-2" style={{ y: m2 }} aria-hidden="true">
              <MockupWindow scene="coffee" />
            </motion.div>
            <motion.div className="hero-mockup hero-mockup-3" style={{ y: m3 }} aria-hidden="true">
              <MockupWindow scene="architecture" />
            </motion.div>
          </div>
        </div>

        {/* The payoff of the held first screen: what the studio makes. */}
        <motion.div className="hero-reveals" style={{ opacity: revealsOpacity, y: revealsY, pointerEvents: revealsPointer }}>
          {heroV2.reveals.map((item, i) => (
            <Glass key={item.title.en} interactive className="hero-reveal-card" style={{ borderRadius: "var(--radius-card)" }}>
              <div className="hero-reveal-inner">
                <span className="mono hero-reveal-index" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="hero-reveal-title">{loc(item.title)}</span>
                <span className="hero-reveal-sub">{loc(item.sub)}</span>
              </div>
            </Glass>
          ))}
          <Glass className="console-strip glass-deep" style={{ borderRadius: "var(--radius-card)" }}>
            <div className="console-strip-inner">
              <span className="console-clock">
                {loc({ fa: "یزد", en: "Yazd" })}
                <bdi>{clock}</bdi>
              </span>
              <span className="console-strip-stat">
                <span className="console-strip-figure">{fmt(6)}</span>
                <span className="console-strip-label">{loc({ fa: "خط خدمت", en: "Service lines" })}</span>
              </span>
              <span className="console-strip-stat">
                <span className="console-strip-figure">{fmt(1)}</span>
                <span className="console-strip-label">{loc({ fa: "محصول منتشرشده", en: "Published product" })}</span>
              </span>
              <a
                className="console-strip-product"
                href="https://hg.hami87.com"
                target="_blank"
                rel="noreferrer"
                aria-label={`${loc({ fa: "حامی حضور", en: "Hami Hozour" })} — ${loc(misc.opensNew)}`}
              >
                {loc({ fa: "حامی حضور", en: "Hami Hozour" })}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Glass>
        </motion.div>

        <button
          type="button"
          className="hero-scroll"
          onClick={() => {
            play("transition");
            document.getElementById("specialties")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {loc(heroDeco.scroll)}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

/* ---------- 01 Specialties ---------- */

function Specialties() {
  const { loc } = useI18n();
  return (
    <SectionShell id="specialties" index={specialties.index} title={specialties.title}>
      <ArtSpecialties />
      <div className="card-grid card-grid-3">
        {specialties.items.map((item, i) => (
          <Reveal key={item.index} index={i}>
            <GlassCard>
              <span className="mono card-index" dir="ltr">
                {item.index}
              </span>
              <h2 className="card-title">{loc(item.title)}</h2>
              <p className="card-desc">{loc(item.desc)}</p>
              <Link to={item.to} className="card-link">
                {loc(misc.details)}
                <ForwardIcon />
              </Link>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- Services grid ---------- */

function ServicesGrid() {
  const { loc } = useI18n();
  return (
    <SectionShell id="services" title={servicesGrid.title}>
      <div className="card-grid card-grid-3">
        {services.map((service, i) => {
          const Icon = SERVICE_ICONS[service.icon];
          return (
            <Reveal key={service.slug} index={i}>
              <GlassCard>
                <Icon size={18} aria-hidden="true" className="card-icon" />
                <h2 className="card-title">{loc(service.title)}</h2>
                <p className="card-desc">{loc(service.short)}</p>
                <Link to={`/services/${service.slug}`} className="card-link">
                  {loc(misc.details)}
                  <ForwardIcon />
                </Link>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

/* ---------- Work: the interactive project cards ---------- */

function Work() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  const { play } = useSound();

  const cards: { data: ProjectCardData; scene: ReactElement }[] = [
    { data: workCards.flagship, scene: <SceneAttendance /> },
    { data: workCards.web, scene: <SceneSite /> },
    { data: workCards.smart, scene: <SceneDashboard /> },
  ];

  return (
    <SectionShell id="work" title={work.title} lead={work.lead}>
      <div className="work-head-row">
        <span className="hero-pill work-pill">
          <span className="hero-pill-dot" aria-hidden="true" />
          {loc(work.label)}
        </span>
        <button
          type="button"
          className="card-link"
          onClick={() => navigate("/projects")}
        >
          {loc(work.viewAll)}
          <ForwardIcon />
        </button>
      </div>
      <div className="work-grid">
        {cards.map(({ data, scene }, i) => (
          <Reveal key={data.title.en} index={i}>
            <ProjectCard
              data={data}
              index={i}
              onNavigate={(to) => {
                play("click");
                navigate(to);
              }}
            >
              {scene}
            </ProjectCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- 02 About ---------- */

function About() {
  const { loc } = useI18n();
  return (
    <SectionShell id="about" index={about.index} title={about.title}>
      <Reveal>
        <GlassPanel>
          <div className="cta-band">
            <p className="solutions-panel-lead">{loc(about.p1)}</p>
            <p className="solutions-panel-lead">{loc(about.p2)}</p>
            <Link to="/projects" className="card-link" style={{ marginBlockStart: 0 }}>
              {loc(about.link)}
              <ForwardIcon />
            </Link>
          </div>
        </GlassPanel>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 03 Solutions: tabs and the counter, as the original ---------- */

function Solutions() {
  const { loc, fmt } = useI18n();
  const [tab, setTab] = useState(solutions.tabs[0].value);
  const index = solutions.tabs.findIndex((t) => t.value === tab);
  const panel = solutions.panels[index];

  return (
    <SectionShell id="solutions" index={solutions.index} title={solutions.title} lead={solutions.intro}>
      <Reveal>
        <GlassPanel className="solutions-stage">
          <div className="solutions-counter" data-sound="toggle">
            <Segmented
              aria-label={loc(solutions.title)}
              items={solutions.tabs.map((t) => ({ value: t.value, label: loc(t.label) }))}
              value={tab}
              onValueChange={setTab}
            />
            <span className="meta" dir="ltr">
              {fmt(index + 1)} / {fmt(solutions.tabs.length)}
            </span>
          </div>
          <ArtSolutions active={index} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              className="solutions-panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              <h3 className="solutions-panel-lead">{loc(panel.lead)}</h3>
              <p>{loc(panel.desc)}</p>
            </motion.div>
          </AnimatePresence>
        </GlassPanel>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 04 Process ---------- */

function Process() {
  const { loc } = useI18n();
  return (
    <SectionShell id="process" index={process.index} title={process.title}>
      <ArtProcess />
      <div className="process-grid">
        {process.steps.map((step, i) => (
          <Reveal key={step.title.en} index={i}>
            <GlassCard>
              <div className="process-step" style={{ padding: 0 }}>
                <span className="mono process-num" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{loc(step.title)}</h3>
                <p>{loc(step.desc)}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  return (
    <SectionShell id="faq" title={homeFaq.title}>
      <FAQAccordion items={homeFaq.items} />
    </SectionShell>
  );
}

/* ---------- Journal teaser ---------- */

function BlogTeaser() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  const posts = blogPosts.slice(0, 2);

  return (
    <SectionShell id="blog" title={blogTeaser.title}>
      <ArtJournal />
      <div className="card-grid card-grid-2" style={{ marginBlockEnd: "var(--space-5)" }}>
        {posts.map((post, i) => (
          <Reveal key={post.slug} index={i}>
            <GlassCard>
              <h2 className="card-title">{loc(post.title)}</h2>
              <p className="card-desc">{loc(post.excerpt)}</p>
              <Link to={`/blog/${post.slug}`} className="card-link">
                {loc(misc.read)}
                <ForwardIcon />
              </Link>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <Button onClick={() => navigate("/blog")}>{loc(misc.allGuides)}</Button>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 05 Contact ---------- */

type ContactValues = {
  name: string;
  business: string;
  contactInfo: string;
  service: string;
  message: string;
};

const FORM_FIELDS = {
  name: form.name,
  business: form.business,
  contactInfo: form.contactInfo,
} as const;

function Contact() {
  const { loc, lang } = useI18n();
  const { play } = useSound();
  const [values, setValues] = useState<ContactValues>({
    name: "",
    business: "",
    contactInfo: "",
    service: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues | "consent", string>>>({});
  const [reviewOpen, setReviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const set =
    (key: keyof ContactValues) =>
    (value: string) =>
      setValues((prev) => ({ ...prev, [key]: value }));

  const composed = () =>
    [
      `${loc(form.name)}: ${values.name}`,
      values.business && `${loc(form.business)}: ${values.business}`,
      `${loc(form.contactInfo)}: ${values.contactInfo}`,
      values.service &&
        `${loc(form.service)}: ${
          loc(
            form.serviceOptions.find((option) => option.value === values.service)
              ?.label ?? { fa: "", en: "" },
          )
        }`,
      `${loc(form.message)}: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = () => {
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = loc(form.required);
    if (!values.contactInfo.trim()) next.contactInfo = loc(form.required);
    if (!values.service) next.service = loc(form.required);
    if (!values.message.trim()) next.message = loc(form.required);
    if (!consent) next.consent = loc(form.consentRequired);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      play("error");
      return;
    }
    play("success");
    setReviewOpen(true);
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(composed());
      setCopied(true);
      play("success");
    } catch {
      // clipboard refused; the text stays visible in the dialog
    }
  };

  const whatsappHref = `https://wa.me/989136875687?text=${encodeURIComponent(composed())}`;

  const labelled = (key: keyof typeof FORM_FIELDS) => ({
    value: values[key],
    onValueChange: set(key),
    "aria-label": loc(FORM_FIELDS[key]),
  });

  return (
    <SectionShell id="contact" index={contact.index} title={contact.title} lead={contact.lead}>
      <ArtContact />
      <div className="contact-grid">
        <Reveal className="contact-info">
          <ul className="contact-channels">
            {phones.map((phone) => (
              <li key={phone.tel}>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${phone.tel}`} dir="ltr">
                  {phone.display}
                </a>
              </li>
            ))}
          </ul>
          <div className="contact-messengers">
            <a
              href={messengers.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              aria-label={loc(messengers.whatsapp.label)}
            >
              <MessageCircle size={16} aria-hidden="true" />
              {loc(messengers.whatsapp.label)}
            </a>
            <a
              href={messengers.telegram.href}
              target="_blank"
              rel="noreferrer"
              aria-label={loc(messengers.telegram.label)}
            >
              <Send size={16} aria-hidden="true" />
              {loc(messengers.telegram.label)}
            </a>
          </div>
          <p className="form-note">{loc(messengers.eitaa)}</p>
          <p className="contact-address">
            <MapPin size={16} aria-hidden="true" />
            <span>{loc(studio.address)}</span>
          </p>
        </Reveal>

        <Reveal index={1}>
          <Glass style={{ borderRadius: "var(--radius-panel)" }} className="glass-deep">
            <form
              className="contact-form glass-panel"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <div className="form-row">
                <div>
                  <label className="field-label" htmlFor="f-name">
                    {loc(form.name)}
                  </label>
                  <Input id="f-name" {...labelled("name")} />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="f-business">
                    {loc(form.business)} ({loc(form.optional)})
                  </label>
                  <Input id="f-business" {...labelled("business")} />
                </div>
              </div>
              <div className="form-row">
                <div>
                  <label className="field-label" htmlFor="f-contact">
                    {loc(form.contactInfo)}
                  </label>
                  <Input id="f-contact" dir="ltr" {...labelled("contactInfo")} />
                  {errors.contactInfo && <p className="form-error">{errors.contactInfo}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="f-service">
                    {loc(form.service)}
                  </label>
                  <Select
                    id="f-service"
                    aria-label={loc(form.service)}
                    items={form.serviceOptions.map((option) => ({
                      value: option.value,
                      label: loc(option.label),
                    }))}
                    value={values.service}
                    onValueChange={set("service")}
                  />
                  {errors.service && <p className="form-error">{errors.service}</p>}
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="f-message">
                  {loc(form.message)}
                </label>
                <textarea
                  id="f-message"
                  className="glass-textarea"
                  rows={4}
                  value={values.message}
                  onChange={(e) => set("message")(e.target.value)}
                  placeholder={loc(form.messagePh)}
                  aria-label={loc(form.message)}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>
              <div>
                <label className="form-consent">
                  <span data-sound="toggle">
                    <Checkbox
                      checked={consent}
                      onCheckedChange={setConsent}
                      aria-label={loc(form.consent)}
                    />
                  </span>
                  <span>
                    {loc(form.consent)}{" "}
                    <Link to="/privacy">{loc(form.consentLink)}</Link>
                    {loc(form.consentEnd)}
                  </span>
                </label>
                {errors.consent && <p className="form-error">{errors.consent}</p>}
              </div>
              <div className="hero-actions">
                <Button variant="filled" type="submit">
                  {loc(form.submit)}
                </Button>
              </div>
              <p className="form-note">{loc(form.note)}</p>
            </form>
          </Glass>
        </Reveal>
      </div>

      {/* The honest handoff: this build has no server, so the composed
          request goes to WhatsApp or the clipboard. */}
      <Dialog
        open={reviewOpen}
        onOpenChange={(next) => {
          if (!next) play("close");
          setReviewOpen(next);
        }}
        title={loc(form.reviewTitle)}
        description={loc(form.reviewDesc)}
        actions={
          <>
            <Button onClick={() => setReviewOpen(false)}>{loc(form.back)}</Button>
            <Button onClick={copyText}>{copied ? loc(form.copied) : loc(form.copy)}</Button>
            <Button
              variant="filled"
              onClick={() => window.open(whatsappHref, "_blank", "noopener")}
            >
              {loc(form.sendWhatsapp)}
            </Button>
          </>
        }
      >
        <pre className="review-text" dir={lang === "fa" ? "rtl" : "ltr"}>
          {composed()}
        </pre>
        <span
          className="form-note"
          style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)" }}
        >
          <CircleCheck size={14} aria-hidden="true" />
          {loc(form.note)}
        </span>
      </Dialog>
    </SectionShell>
  );
}
