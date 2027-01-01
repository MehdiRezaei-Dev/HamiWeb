// The one live figure on the site, and it is real: the current time in the
// studio's own zone. Digits are Latin in both languages (the user's rule).

import { useEffect, useState } from "react";

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  numberingSystem: "latn",
});

export function useTehranClock(withSeconds = false) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), withSeconds ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [withSeconds]);

  const full = clockFormat.format(now);
  return withSeconds ? full : full.slice(0, 5);
}
