import { useEffect } from "react";
import type { Localized } from "../content/types";
import { useI18n } from "../i18n/I18nProvider";

export function usePageTitle(title: Localized) {
  const { loc } = useI18n();
  const text = loc(title);
  useEffect(() => {
    document.title = text;
  }, [text]);
}
