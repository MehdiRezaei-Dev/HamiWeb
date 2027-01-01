// BlogIndex — the journal: four decision guides, no dates invented.

import { Link } from "react-router-dom";
import { Glass, Button } from "glisse";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { ForwardIcon } from "../components/icons";
import { blogIndexTitle, blogIntro, blogPosts } from "../content/blog";
import { misc, titles } from "../content/shared";

export function BlogIndex() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  usePageTitle(titles.blog);

  return (
    <>
      <PageHead title={blogIndexTitle} lead={blogIntro} trail={[{ label: navBlog }]} />
      <div className="content">
        <div className="card-grid card-grid-2" style={{ marginBlockEnd: "var(--space-8)" }}>
          {blogPosts.map((post, i) => (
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
          <Glass className="glass-deep" style={{ borderRadius: "var(--radius-panel)" }}>
            <div className="cta-band glass-panel">
              <h2 className="card-title">{loc({ fa: "سؤالی درباره پروژه دارید؟", en: "A question about a project?" })}</h2>
              <p className="card-desc">
                {loc({
                  fa: "می‌توانید نیازتان را توضیح دهید تا درباره طراحی یا توسعه مناسب گفت‌وگو کنیم.",
                  en: "Describe your need and we will talk through the right design or development path.",
                })}
              </p>
              <Button variant="filled" onClick={() => navigate("/#contact")}>
                {loc({ fa: "ارتباط با حامی", en: "Contact Hami" })}
              </Button>
            </div>
          </Glass>
        </Reveal>
      </div>
    </>
  );
}

const navBlog = { fa: "مجله و راهنما", en: "Journal" };
