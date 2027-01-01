// ServicesIndex — what the studio does, in the original's six lines.

import { Link, useNavigate } from "react-router-dom";
import { Button } from "glisse";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { GlassCard, GlassPanel } from "../components/GlassCard";
import { ForwardIcon } from "../components/icons";
import { services } from "../content/services";
import { titles } from "../content/shared";

export function ServicesIndex() {
  const { loc } = useI18n();
  usePageTitle(titles.services);

  return (
    <>
      <PageHead
        title={{ fa: "خدمات استودیو حامی", en: "Studio Hami services" }}
        lead={{
          fa: "طراحی و توسعه محصولات دیجیتال برای کسب‌وکارهای سراسر ایران",
          en: "Design and development of digital products for businesses across Iran",
        }}
        trail={[{ label: { fa: "خدمات", en: "Services" } }]}
      />
      <div className="content">
        <div className="card-grid card-grid-3" style={{ marginBlockEnd: "var(--space-8)" }}>
          {services.map((service, i) => (
            <Reveal key={service.slug} index={Math.min(i, 5)}>
              <GlassCard>
                <span className="mono card-index" dir="ltr">
                  {String(service.order).padStart(2, "0")}
                </span>
                <h2 className="card-title">{loc(service.title)}</h2>
                <p className="card-desc">{loc(service.short)}</p>
                <Link to={`/services/${service.slug}`} className="card-link">
                  {loc({ fa: "جزئیات این خدمت", en: "About this service" })}
                  <ForwardIcon />
                </Link>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <GlassPanel>
            <div className="cta-band">
              <h2 className="card-title">{loc({ fa: "کار ما را ببینید", en: "See our work" })}</h2>
              <p className="card-desc">
                {loc({
                  fa: "محصولات منتشرشده و پروژه‌های معرفی‌شده در صفحه نمونه‌کارها فهرست شده‌اند.",
                  en: "Published products and introduced projects are listed on the portfolio page.",
                })}
              </p>
              <ServicesCta />
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </>
  );
}

function ServicesCta() {  const { loc } = useI18n();
  const navigate = useNavigate();
  return (
    <Button variant="filled" onClick={() => navigate("/projects")}>
      {loc({ fa: "محصولات و نمونه‌کارها", en: "Products & portfolio" })}
    </Button>
  );
}
