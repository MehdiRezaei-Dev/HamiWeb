// Footer — brand and contact, the site's paths, the eNamad seal (its real
// link), the effects switch (the original's «پخش جلوه‌ها») and back to top.

import { Glass, Button } from "glisse";
import { Link } from "react-router-dom";
import { ArrowUp, MapPin, Phone } from "lucide-react";
import { brand, studio, phones, messengers, enamad, footer, nav } from "../content/shared";
import { services } from "../content/services";
import { useI18n } from "../i18n/I18nProvider";
import { EffectsSwitch } from "./EffectsSwitch";

export function Footer() {
  const { loc } = useI18n();

  const siteLinks = [
    { label: nav.projects, to: "/projects" },
    { label: nav.blog, to: "/blog" },
    { label: footer.contactPaths, to: "/#contact" },
    { label: footer.privacy, to: "/privacy" },
  ];

  return (
    <footer className="footer-wrap">
      <Glass className="glass-deep" style={{ borderRadius: "var(--radius-panel)" }}>
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-col">
              <p className="footer-brand">
                {loc(brand.name)}
                <span className="footer-brand-latin">{brand.latin}</span>
              </p>
              <ul className="footer-contact" aria-label={loc(footer.title)}>
                {phones.map((phone) => (
                  <li key={phone.tel}>
                    <Phone size={16} aria-hidden="true" />
                    <a href={`tel:${phone.tel}`} dir="ltr">
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <MapPin size={16} aria-hidden="true" />
                  <span>{loc(studio.address)}</span>
                </li>
              </ul>
              <p className="footer-note">{loc(studio.addressNote)}</p>
              <div className="footer-messengers">
                <a href={messengers.whatsapp.href} target="_blank" rel="noreferrer">
                  {loc(messengers.whatsapp.label)}
                </a>
                <a href={messengers.telegram.href} target="_blank" rel="noreferrer">
                  {loc(messengers.telegram.label)}
                </a>
              </div>
              <p className="footer-note">{loc(messengers.eitaa)}</p>
            </div>

            <nav className="footer-col" aria-label={loc(footer.services)}>
              <h2 className="footer-heading">{loc(footer.services)}</h2>
              <ul>
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>{loc(service.title)}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer-col" aria-label={loc(footer.site)}>
              <h2 className="footer-heading">{loc(footer.site)}</h2>
              <ul>
                <li>
                  <Link to="/">{loc(nav.home)}</Link>
                </li>
                {siteLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{loc(link.label)}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-col footer-side">
              <a className="footer-enamad" href={enamad.href} target="_blank" rel="noreferrer">
                <span className="footer-enamad-mark" aria-hidden="true">
                  <bdi>eNamad</bdi>
                </span>
                <span className="footer-enamad-text">
                  <span>{loc(enamad.label)}</span>
                  <span className="footer-note">{loc(enamad.hint)}</span>
                </span>
              </a>

              <label className="footer-effects" htmlFor="effects-switch">
                <span className="footer-effects-text">
                  <span>{loc(footer.effects)}</span>
                  <span className="footer-note">{loc(footer.effectsHint)}</span>
                </span>
                <EffectsSwitch id="effects-switch" />
              </label>

              <Button size="sm" icon={<ArrowUp />} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                {loc(footer.backToTop)}
              </Button>
            </div>
          </div>

          <div className="footer-base">
            <span>{loc(brand.copyright)}</span>
            <span className="footer-tagline">{brand.tagline}</span>
          </div>
        </div>
      </Glass>
    </footer>
  );
}
