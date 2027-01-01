// NotFound — a page that is off the map, in the terrain's own language.

import { useNavigate } from "react-router-dom";
import { Button } from "glisse";
import { misc, pageTitle } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { usePageTitle } from "../lib/usePageTitle";
import { PageHead } from "../components/PageHead";

export function NotFound() {
  const { loc } = useI18n();
  const navigate = useNavigate();
  usePageTitle(pageTitle(misc.notFoundTitle));

  return (
    <>
      <PageHead title={misc.notFoundTitle} lead={misc.notFoundText} />
      <div className="content" style={{ paddingBottom: "var(--space-10)" }}>
        <Button variant="filled" onClick={() => navigate("/")}>
          {loc({ fa: "بازگشت به خانه", en: "Back to home" })}
        </Button>
      </div>
    </>
  );
}
