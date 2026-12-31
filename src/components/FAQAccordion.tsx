// FAQAccordion — glisse has no accordion (documented gap), so this is a
// minimal build on Glass: one question per surface, chevron rotation,
// height animation, full aria wiring.

import { useState } from "react";
import { Glass } from "glisse";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { Localized } from "../content/types";
import { useI18n } from "../i18n/I18nProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FAQAccordion({ items }: { items: { q: Localized; a: Localized }[] }) {
  const { loc } = useI18n();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Glass key={loc(item.q)} style={{ borderRadius: "var(--radius-card)" }}>
            <h3 className="faq-q-row">
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{loc(item.q)}</span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="faq-chevron"
                  style={{ transform: isOpen ? "rotate(180deg)" : undefined }}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="faq-a">{loc(item.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Glass>
        );
      })}
    </div>
  );
}
