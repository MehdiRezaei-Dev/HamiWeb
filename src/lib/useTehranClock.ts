// The one live figure on the site, and it is real: the current time in the
// studio's own zone. The weekday index follows the Iranian week (Saturday first).

import { useEffect, useState } from "react";
import type { Lang } from "../content/types";

const WEEK = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

export function useTehranClock(lang: Lang, withSeconds = false) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), withSeconds ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [withSeconds]);

  const base = { timeZone: "Asia/Tehran", hour: "2-digit" as const, minute: "2-digit" as const, hour12: false };
  const time = new Intl.DateTimeFormat(
    lang === "fa" ? "fa-IR" : "en-GB",
    withSeconds ? { ...base, second: "2-digit" } : base,
  ).format(now);
  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tehran", weekday: "short" }).format(now);

  return { time, dayIndex: Math.max(0, WEEK.indexOf(weekday)) };
}
