// ServiceDetail — the shared template of the six service pages, in the
// original's order: hero → solutions → path → FAQ → learn more → related
// → the "what is your problem?" band.

import { Link, useNavigate, useParams } from "react-router-dom";
import { Glass, Button } from "glisse";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { SectionShell } from "../components/SectionShell";
import { FAQAccordion } from "../components/FAQAccordion";
import { GlassCard, GlassPanel } from "../components/GlassCard";
import { ForwardIcon } from "../components/icons";
import { serviceBySlug, services } from "../content/services";
import { misc, pageTitle } from "../content/shared";
import { NotFound } from "./NotFound";

export function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  const { loc, fmt } = useI18n();
  const navigate = useNavigate();
  usePageTitle(service ? pageTitle(service.title) : pageTitle(misc.notFoundTitle));

  if (!service) return <NotFound />;

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <PageHead
        index={String(service.order).padStart(2, "0")}
        title={service.hero}
        lead={service.intro}
        trail={[
          { label: { fa: "خدمات", en: "Services" }, to: "/services" },
          { label: service.title },
        ]}
        action={
          <Button variant="filled" onClick={() => navigate("/#contact")}>
            {loc({ fa: "مشاوره درباره این خدمت", en: "Consult about this service" })}
          </Button>
        }
      />

      <SectionShell title={{ fa: "چه راهکارهایی قابل بررسی است؟", en: "Which solutions can be reviewed?" }}>
        <div className="card-grid">
          {service.solutions.map((solution, i) => (
            <Reveal key={solution.title.en} index={i}>
              <GlassCard>
                <span className="mono card-index" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="card-title">{loc(solution.title)}</h3>
                <p className="card-desc">{loc(solution.desc)}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell title={{ fa: "مسیر اجرای پروژه", en: "The project path" }}>
        <div className="process-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))" }}>
          {service.process.map((step, i) => (
            <Reveal key={step.en} index={i}>
              <GlassCard>
                <div className="process-step" style={{ padding: 0 }}>
                  <span className="mono process-num" dir="ltr">
                    {fmt(i + 1)}
                  </span>
                  <p>{loc(step)}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="footer-note" style={{ marginBlockStart: "var(--space-4)" }}>
            {loc({
              fa: "هزینه و زمان‌بندی پس از شناخت نیاز و تعیین دامنه مشخص می‌شود.",
              en: "Cost and timing are set after understanding the need and defining the scope.",
            })}
          </p>
        </Reveal>
      </SectionShell>

      <SectionShell title={{ fa: "سؤال‌های متداول", en: "Frequent questions" }}>
        <FAQAccordion items={service.faqs} />
      </SectionShell>

      {service.learnMore && (
        <SectionShell title={{ fa: "بیشتر بدانید", en: "Learn more" }}>
          <Reveal>
            <div className="related-links">
              {service.learnMore.map((link) => (
                <Glass key={link.to} style={{ borderRadius: "var(--radius-control)" }}>
                  <Link to={link.to} className="card-link" style={{ padding: "var(--space-3) var(--space-4)", marginBlockStart: 0 }}>
                    {loc(link.label)}
                    <ForwardIcon />
                  </Link>
                </Glass>
              ))}
            </div>
          </Reveal>
        </SectionShell>
      )}

      <SectionShell title={{ fa: "مسیرهای مرتبط", en: "Related paths" }}>
        <Reveal>
          <div className="related-links">
            {related.map((s) => (
              <Glass key={s.slug} style={{ borderRadius: "var(--radius-control)" }}>
                <Link to={`/services/${s.slug}`} className="card-link" style={{ padding: "var(--space-3) var(--space-4)", marginBlockStart: 0 }}>
                  {loc(s.title)}
                </Link>
              </Glass>
            ))}
          </div>
        </Reveal>
      </SectionShell>

      <div className="content" style={{ paddingBottom: "var(--space-10)" }}>
        <Reveal>
          <GlassPanel>
            <div className="cta-band">
              <h2 className="section-title">{loc({ fa: "مسئله شما چیست؟", en: "What is your problem?" })}</h2>
              <p>
                {loc({
                  fa: "نیاز خود را شرح دهید تا مسیر مناسب با هم بررسی شود.",
                  en: "Describe your need and we will review the right path together.",
                })}
              </p>
              <ServiceCta />
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </>
  );
}

function ServiceCta() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  return (
    <Button variant="filled" onClick={() => navigate("/#contact")}>
      {loc({ fa: "ثبت درخواست همکاری", en: "Submit a collaboration request" })}
    </Button>
  );
}
