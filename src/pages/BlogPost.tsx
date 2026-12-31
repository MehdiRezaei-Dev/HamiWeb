// BlogPost — the article template: breadcrumb, title, subtitle, the
// numbered sections, then the related paths the original links to.

import { Link, useParams } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { ForwardIcon } from "../components/icons";
import { postBySlug } from "../content/blog";
import { misc, pageTitle } from "../content/shared";
import { NotFound } from "./NotFound";

export function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  const { loc } = useI18n();
  usePageTitle(post ? pageTitle(post.title) : pageTitle(misc.notFoundTitle));

  if (!post) return <NotFound />;

  return (
    <>
      <PageHead
        title={post.title}
        lead={post.subtitle}
        trail={[
          { label: { fa: "مجله و راهنما", en: "Journal" }, to: "/blog" },
          { label: post.title },
        ]}
      />
      <div className="content" style={{ paddingBottom: "var(--space-12)" }}>
        <article className="article">
          {post.sections.map((section, i) => (
            <Reveal key={section.h.en} className="article-section" index={Math.min(i, 3)}>
              <h2>
                <span className="mono" dir="ltr" style={{ marginInlineEnd: "var(--space-2)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {loc(section.h)}
              </h2>
              <p>{loc(section.p)}</p>
            </Reveal>
          ))}

          <Reveal>
            <GlassCard>
              <h2 className="card-title">{loc({ fa: "مسیرهای مرتبط", en: "Related paths" })}</h2>
              <div className="related-links">
                {post.related.map((link) => (
                  <Link key={link.to + link.label.en} to={link.to} className="card-link" style={{ marginBlockStart: 0 }}>
                    {loc(link.label)}
                    <ForwardIcon />
                  </Link>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </article>
      </div>
    </>
  );
}
