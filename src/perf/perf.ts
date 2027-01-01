// The one place that knows how the device is doing. The monitor runs a
// rAF loop (paused while the tab is hidden) and publishes once a second;
// the error capture records what the window throws. Both are stores, not
// React state, so nothing re-renders except what asks to.

export interface PerfSnapshot {
  fps: number; // frames in the last second
  frameMs: number; // smoothed mean frame time
  worstMs: number; // worst frame in the last second
  longFrames: number; // frames over 25ms since load
  totalFrames: number;
  running: boolean;
}

export interface ErrorEntry {
  at: number;
  message: string;
  source: string;
}

type Listener = () => void;

function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => value,
    set: (next: T | ((prev: T) => T)) => {
      value = typeof next === "function" ? (next as (p: T) => T)(value) : next;
      listeners.forEach((l) => l());
    },
    subscribe: (l: Listener) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

const perfStore = createStore<PerfSnapshot>({
  fps: 0,
  frameMs: 0,
  worstMs: 0,
  longFrames: 0,
  totalFrames: 0,
  running: false,
});

const errorStore = createStore<ErrorEntry[]>([]);

export const getPerf = perfStore.get;
export const subscribePerf = perfStore.subscribe;
export const getErrors = errorStore.get;
export const subscribeErrors = errorStore.subscribe;

let started = false;

/** Starts the frame monitor once. Cheap: one timestamp per frame, one publish per second. */
export function startPerfMonitor() {
  if (started) return;
  started = true;

  let raf = 0;
  let last = 0;
  let frames = 0; // frames in the current one-second window
  let windowStart = 0;
  let worst = 0;
  let total = 0;
  let long = 0;
  const recent: number[] = []; // the last 30 frame times, for the mean

  const frame = (now: number) => {
    if (last) {
      const delta = now - last;
      frames += 1;
      total += 1;
      if (delta > 25) long += 1;
      if (delta > worst) worst = delta;
      recent.push(delta);
      if (recent.length > 30) recent.shift();

      if (now - windowStart >= 1000) {
        const mean = recent.reduce((a, b) => a + b, 0) / Math.max(recent.length, 1);
        perfStore.set({
          fps: frames,
          frameMs: Math.round(mean * 10) / 10,
          worstMs: Math.round(worst),
          longFrames: long,
          totalFrames: total,
          running: true,
        });
        frames = 0;
        worst = 0;
        windowStart = now;
      }
    } else {
      windowStart = now;
    }
    last = now;
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (document.hidden || raf) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    perfStore.set((p) => ({ ...p, running: false }));
  };

  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  start();
}

/** Records window errors and unhandled rejections for the diagnostics bar. */
export function installErrorCapture() {
  const push = (message: string, source: string) => {
    errorStore.set((list) => [...list.slice(-9), { at: Date.now(), message: message.slice(0, 300), source }]);
  };
  window.addEventListener("error", (e) => push(e.message || "Script error", e.filename?.split("/").pop() ?? "script"));
  window.addEventListener("unhandledrejection", (e) => {
    const reason = e.reason as { message?: string } | string;
    push(typeof reason === "string" ? reason : (reason?.message ?? "Unhandled rejection"), "promise");
  });
}

export function clearErrors() {
  errorStore.set([]);
}

// ---- Device signals ----

export interface DeviceSignals {
  memory: number | null; // GB, approximate (Chromium only)
  cores: number;
  connection: string | null; // effective type (Chromium only)
  saveData: boolean;
  dpr: number;
  touch: boolean;
  reducedMotion: boolean;
}

export function readSignals(): DeviceSignals {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { effectiveType?: string; saveData?: boolean };
  };
  return {
    memory: nav.deviceMemory ?? null,
    cores: navigator.hardwareConcurrency || 1,
    connection: nav.connection?.effectiveType ?? null,
    saveData: nav.connection?.saveData ?? false,
    dpr: window.devicePixelRatio || 1,
    touch: window.matchMedia("(pointer: coarse)").matches,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}

/** The static half of the decision: what the device says about itself before it has drawn a frame. */
export function staticVerdict(signals: DeviceSignals): { lite: boolean; reason: string } {
  if (signals.saveData) return { lite: true, reason: "Data Saver is on" };
  if (signals.memory !== null && signals.memory <= 2) return { lite: true, reason: `${signals.memory} GB memory` };
  if (signals.cores <= 4) return { lite: true, reason: `${signals.cores} CPU cores` };
  if (signals.connection && /2g/.test(signals.connection)) return { lite: true, reason: `${signals.connection} network` };
  return { lite: false, reason: "Device reports enough resources" };
}
