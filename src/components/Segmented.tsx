import type { ComponentProps } from "react";
import { SegmentedControl } from "glisse";
import { useI18n } from "../i18n/I18nProvider";

// A SegmentedControl in the page's reading direction. glisse places the
// thumb with left-to-right math (a translateX it writes itself), so in a
// right-to-left page the control is laid out left to right with its items
// in reverse: the first item still sits at the right, under its own thumb,
// and the Left arrow still means "next".
export function Segmented({ items, ...props }: ComponentProps<typeof SegmentedControl>) {
  const { dir } = useI18n();

  return (
    <div dir="ltr" className="segmented">
      <SegmentedControl {...props} items={dir === "rtl" ? [...items].reverse() : items} />
    </div>
  );
}
