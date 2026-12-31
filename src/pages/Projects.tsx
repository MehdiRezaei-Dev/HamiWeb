// Projects — from idea to real product: the published flagship with its
// live link, then the custom-project paths. Faithful to the original.

import { Link, useNavigate } from "react-router-dom";
import { Glass, Button } from "glisse";
import { ArrowUpRight, CircleCheck, ExternalLink, MonitorSmartphone } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { SectionShell } from "../components/SectionShell";
import { GlassCard } from "../components/GlassCard";
import { ForwardIcon } from "../components/icons";
import { customProjects, flagship, products, projectsCta, projectsHero } from "../content/projects";
import { misc, titles } from "../content/shared";

export function Projects() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  usePageTitle(titles.projects);

  return (
    <>
      <PageHead
        title={projectsHero.title}
        lead={projectsHero.lead}
        trail={[{ label: navProjects }]}
        action={
          <div className="hero-actions">
            <Button variant="filled" onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
              {loc(projectsHero.primary)}
            </Button>
            <Button onClick={() => navigate("/#contact")}>{loc(projectsHero.secondary)}</Button>
          </div>
        }
      />

      {/* Products: the one published system, real and linked. */}
      <SectionShell id="products" title={products.title} lead={products.intro}>
        <Reveal>
          <Glass className="glass-deep" style={{ borderRadius: "var(--radius-panel)" }}>
            <div className="product-card glass-panel">
              <div className="product-side">
                <div className="product-head">
                  <h3 className="card-title">{loc(flagship.name)}</h3>
                  <span className="product-tag">{loc(flagship.tag)}</span>
                </div>
                <p className="card-desc">{loc(flagship.desc)}</p>
                <ul className="product-features">
                  {flagship.features.map((feature) => (
                    <li key={feature.en}>
                      <CircleCheck size={16} aria-hidden="true" />
                      {loc(feature)}
                    </li>
                  ))}
                </ul>
                <a
                  className="card-link"
                  href={flagship.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${loc(flagship.cta)} — ${loc(misc.opensNew)}`}
                >
                  {loc(flagship.cta)}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="product-visual">
                <MonitorSmartphone size={20} aria-hidden="true" className="card-icon" />
                <span className="product-visual-domain">
                  <bdi>{flagship.href.replace("https://", "")}</bdi>
                </span>
                <span className="footer-note">
                  {loc({
                    fa: "وب‌اپ تحت وب؛ نسخه موبایل و PWA.",
                    en: "A web-based system; mobile version and PWA.",
                  })}
                </span>
              </div>
            </div>
          </Glass>
        </Reveal>
        <Reveal>
          <p className="footer-note" style={{ marginTop: "var(--space-4)" }}>
            {loc({
              fa: "برای آشنایی با پروژه‌های متناسب با حوزه کاری شما و سفارش راهکار اختصاصی، با ما در ارتباط باشید.",
              en: "To learn about projects that fit your field, and to order a custom solution, get in touch.",
            })}
          </p>
        </Reveal>
      </SectionShell>

      {/* Custom projects: the two paths, as the original lists them. */}
      <SectionShell title={customProjects.title} lead={customProjects.sub}>
        <Reveal>
          <p className="footer-note" style={{ marginBlockEnd: "var(--space-5)" }}>
            {loc(customProjects.note)}
          </p>
        </Reveal>
        <div className="card-grid">
          {customProjects.cards.map((card, i) => (
            <Reveal key={card.title.en} index={i}>
              <GlassCard>
                <h3 className="card-title">{loc(card.title)}</h3>
                <p className="card-desc">{loc(card.desc)}</p>
                <Link to={card.to} className="card-link">
                  {loc(card.linkLabel)}
                  <ForwardIcon />
                </Link>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      {/* CTA */}
      <div className="content">
        <Reveal>
          <Glass className="glass-deep" style={{ borderRadius: "var(--radius-panel)" }}>
            <div className="cta-band glass-panel">
              <p className="solutions-panel-lead">{loc(projectsCta.text)}</p>
              <Button variant="filled" onClick={() => navigate("/#contact")}>
                {loc(projectsCta.button)}
              </Button>
            </div>
          </Glass>
        </Reveal>
        <Reveal>
          <p className="footer-note" style={{ marginTop: "var(--space-4)" }}>
            <ExternalLink size={12} aria-hidden="true" style={{ display: "inline" }} /> {loc(misc.opensNew)}: hg.hami87.com
          </p>
        </Reveal>
      </div>
    </>
  );
}

const navProjects = { fa: "نمونه‌کارها", en: "Projects" };
