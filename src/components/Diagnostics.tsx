// Diagnostics — the status bar (rule R14). A small glass chip shows the
// frame rate and the version being drawn; a press opens a panel with what
// the device says about itself, what the frame rate did, any error the page
// has thrown, and the quality switch. It exists to answer "what is wrong
// on this phone" without a debugger.

import { useEffect, useState } from "react";
import { Glass, Button } from "glisse";
import { Activity, Copy, X } from "lucide-react";
import { diag } from "../content/shared";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme, type Quality } from "../theme/ThemeProvider";
import {
  getPerf,
  getErrors,
  readSignals,
  subscribeErrors,
  subscribePerf,
  clearErrors,
  type DeviceSignals,
  type PerfSnapshot,
} from "../perf/perf";
import { useSound } from "../sound/useSound";
import { Segmented } from "./Segmented";

declare const __APP_VERSION__: string;

type MemoryInfo = { usedJSHeapSize: number; jsHeapSizeLimit: number };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="diag-row">
      <span className="diag-label">{label}</span>
      <span className="diag-value" dir="ltr">
        {value}
      </span>
    </div>
  );
}

function buildReport(signals: DeviceSignals, perf: PerfSnapshot, tier: string, reason: string, settings: string) {
  return JSON.stringify(
    {
      app: `Beta ${__APP_VERSION__}`,
      at: new Date().toISOString(),
      url: location.href,
      tier,
      reason,
      perf: { fps: perf.fps, frameMs: perf.frameMs, worstMs: perf.worstMs, longFrames: perf.longFrames },
      device: signals,
      viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio },
      settings: JSON.parse(settings),
      errors: getErrors(),
      userAgent: navigator.userAgent,
    },
    null,
    2,
  );
}

export function Diagnostics() {
  const { loc, fmt } = useI18n();
  const { settings, update, tier, tierReason } = useTheme();
  const { play } = useSound();
  const [open, setOpen] = useState(false);
  const [perf, setPerf] = useState<PerfSnapshot>(getPerf);
  const [errors, setErrors] = useState(getErrors);
  const [copied, setCopied] = useState(false);
  const [signals] = useState(readSignals);

  useEffect(() => {
    const off = subscribePerf(() => setPerf(getPerf()));
    return () => {
      off();
    };
  }, []);
  useEffect(() => {
    const off = subscribeErrors(() => setErrors(getErrors()));
    return () => {
      off();
    };
  }, []);

  if (!settings.diagnostics) return null;

  const memory = (performance as Performance & { memory?: MemoryInfo }).memory;
  const tone = perf.fps >= 50 ? "ok" : perf.fps >= 30 ? "warn" : "err";
  const label = loc(diag.open);

  const copyReport = async () => {
    const text = buildReport(signals, perf, tier, tierReason, JSON.stringify(settings));
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      play("success");
    } catch {
      // clipboard refused (no secure context): the report stays on screen
    }
  };

  return (
    <div className="diag" data-sound="click">
      {open && (
        <Glass className="diag-panel" style={{ borderRadius: "var(--radius-card)" }}>
          <div className="diag-head">
            <span className="diag-title">
              <Activity size={16} aria-hidden="true" />
              {label}
              <span className="meta">Beta {__APP_VERSION__}</span>
            </span>
            <Button size="sm" icon={<X />} aria-label={loc(diag.close)} onClick={() => setOpen(false)} />
          </div>

          <Row label={loc(diag.fps)} value={`${perf.fps}`} />
          <Row label={loc(diag.frame)} value={`${perf.frameMs} ms · ${perf.worstMs} ms`} />
          <Row label={loc(diag.longFrames)} value={`${fmt(perf.longFrames)} / ${fmt(perf.totalFrames)}`} />
          <Row
            label={loc(diag.memory)}
            value={memory ? `${(memory.usedJSHeapSize / 1048576).toFixed(0)} / ${(memory.jsHeapSizeLimit / 1048576).toFixed(0)} MB` : loc(diag.unknown)}
          />
          <Row
            label={loc(diag.device)}
            value={`${signals.cores} ${loc(diag.cores)} · ${signals.memory ? `${signals.memory} GB` : loc(diag.unknown)}`}
          />
          <Row label={loc(diag.network)} value={signals.connection ?? loc(diag.unknown)} />
          <Row label={loc(diag.screen)} value={`${innerWidth}×${innerHeight} · ${signals.dpr}x`} />
          <Row label={loc(diag.glass)} value={`${fmt(document.querySelectorAll(".lg-glass").length)}`} />

          <fieldset className="studio-row diag-quality">
            <legend>{loc(diag.quality)}</legend>
            <Segmented
              aria-label={loc(diag.quality)}
              items={[
                { value: "auto", label: loc(diag.auto) },
                { value: "full", label: loc(diag.full) },
                { value: "lite", label: loc(diag.lite) },
              ]}
              value={settings.quality}
              onValueChange={(value) => update({ quality: value as Quality })}
            />
            <p className="diag-hint">
              {tier === "lite" ? loc(diag.lite) : loc(diag.full)} — {loc(diag.why)}: {tierReason}
            </p>
          </fieldset>

          <div className="diag-errors">
            <span className="diag-label">
              {loc(diag.errors)} · {fmt(errors.length)}
            </span>
            {errors.length === 0 ? (
              <p className="diag-hint">{loc(diag.noErrors)}</p>
            ) : (
              <ul className="diag-list">
                {errors.map((error) => (
                  <li key={error.at}>
                    <bdi>{error.message}</bdi>
                    <span className="meta"> · {error.source}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="diag-actions">
            <Button size="sm" onClick={copyText(copyReport, setCopied)} icon={<Copy />}>
              {copied ? loc(diag.copied) : loc(diag.copyReport)}
            </Button>
            <Button size="sm" onClick={() => { clearErrors(); play("close"); }}>
              {loc(diag.clear)}
            </Button>
          </div>
        </Glass>
      )}

      <Button
        size="sm"
        className="diag-pill"
        aria-label={`${label} — ${perf.fps} fps, ${tier}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="diag-dot" data-tone={tone} aria-hidden="true" />
        {perf.fps} fps · {tier === "lite" ? loc(diag.lite) : loc(diag.full)}
      </Button>
    </div>
  );
}

function copyText(run: () => Promise<void>, setCopied: (v: boolean) => void) {
  return () => {
    void run();
    window.setTimeout(() => setCopied(false), 1600);
  };
}
