// SoundEngine — the site's engineered UI sounds (rule R4).
//
// Every slot has a synthesized voice. A recorded sample overrides it: drop
// public/sounds/<slot>.mp3|webm|ogg|wav and it is used for that slot instead.
// The engine starts on the first user gesture (autoplay policy), follows the
// effects toggle and the master volume, rate-limits hover ticks, and keeps
// every voice short and low so layers never stack into noise.

export type SoundSlot =
  | "click" // a press: buttons, links, menu items
  | "hover" // entering something pressable
  | "toggle" // a switch or a segment turned on
  | "open" // a sheet or dialog arriving
  | "close" // it leaving
  | "transition" // a jump between sections
  | "success" // a form accepted, a copy made
  | "error" // a form refused
  | "switch"; // appearance or language changed: a glass chime

const EXTENSIONS = ["mp3", "webm", "ogg", "wav"];

class SoundEngine {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private samples = new Map<SoundSlot, AudioBuffer>();
  private probed = new Set<SoundSlot>();
  private lastHover = 0;
  private enabled = true;
  private volume = 0.6;

  setEnabled(on: boolean) {
    this.enabled = on;
  }

  setVolume(volume: number) {
    this.volume = Math.min(1, Math.max(0, volume));
    if (this.context && this.master) {
      this.master.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.02);
    }
  }

  /** Opens the audio context from a real gesture. Safe to call on every press. */
  unlock() {
    if (!this.context) {
      const AudioCtor = window.AudioContext;
      if (!AudioCtor) return;
      this.context = new AudioCtor();
      this.master = this.context.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.context.destination);
      this.noise = this.makeNoise();
    }
    if (this.context.state === "suspended") void this.context.resume();
  }

  play(slot: SoundSlot) {
    if (!this.enabled || this.volume === 0) return;
    this.unlock();
    if (!this.context || !this.master) return;

    if (slot === "hover") {
      const now = performance.now();
      if (now - this.lastHover < 90) return;
      this.lastHover = now;
    }

    const sample = this.samples.get(slot);
    if (sample) this.playSample(sample);
    else this.synth(slot);

    // The first time a slot is heard, look for a recorded sample for it.
    if (!this.probed.has(slot)) {
      this.probed.add(slot);
      void this.loadSample(slot);
    }
  }

  private async loadSample(slot: SoundSlot) {
    for (const ext of EXTENSIONS) {
      try {
        const res = await fetch(`/sounds/${slot}.${ext}`);
        const type = res.headers.get("content-type") ?? "";
        if (!res.ok || !type.startsWith("audio/")) continue;
        const sample = await this.context?.decodeAudioData(await res.arrayBuffer());
        if (sample) this.samples.set(slot, sample);
        return;
      } catch {
        // no sample in this format; the synth voice stays
      }
    }
  }

  private playSample(sample: AudioBuffer) {
    const context = this.context!;
    const source = context.createBufferSource();
    source.buffer = sample;
    const gain = context.createGain();
    gain.gain.value = 0.8;
    source.connect(gain).connect(this.master!);
    source.start();
  }

  // ---- synthesis ----

  private makeNoise(): AudioBuffer {
    const context = this.context!;
    const length = context.sampleRate * 0.5;
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1;
    return buffer;
  }

  /** Rise quickly, fall exponentially: the shape of a tap on glass. */
  private envelope(gain: GainNode, start: number, peak: number, decay: number) {
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
  }

  private tone(type: OscillatorType, from: number, to: number, start: number, duration: number, peak: number) {
    const oscillator = this.context!.createOscillator();
    const gain = this.context!.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    if (to !== from) oscillator.frequency.exponentialRampToValueAtTime(Math.max(to, 1), start + duration);
    this.envelope(gain, start, peak, duration);
    oscillator.connect(gain).connect(this.master!);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  private swish(start: number, rising: boolean, peak: number, duration: number) {
    const source = this.context!.createBufferSource();
    source.buffer = this.noise;
    const filter = this.context!.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(rising ? 300 : 1200, start);
    filter.frequency.exponentialRampToValueAtTime(rising ? 1400 : 250, start + duration);
    const gain = this.context!.createGain();
    this.envelope(gain, start, peak, duration);
    source.connect(filter).connect(gain).connect(this.master!);
    source.start(start);
    source.stop(start + duration + 0.05);
  }

  private synth(slot: SoundSlot) {
    const t = this.context!.currentTime + 0.005;
    switch (slot) {
      case "click": // a soft pop with a dry tick on top
        this.tone("triangle", 420, 170, t, 0.07, 0.16);
        this.tone("sine", 1200, 900, t, 0.02, 0.05);
        break;
      case "hover":
        this.tone("sine", 1750, 1650, t, 0.03, 0.03);
        break;
      case "toggle": // a thock: a drop with a low knock under it
        this.tone("sine", 320, 180, t, 0.09, 0.18);
        this.tone("square", 90, 70, t, 0.04, 0.06);
        break;
      case "open":
        this.swish(t, true, 0.09, 0.28);
        break;
      case "close":
        this.swish(t, false, 0.08, 0.24);
        break;
      case "transition":
        this.tone("sine", 120, 70, t, 0.35, 0.07);
        this.swish(t, true, 0.04, 0.4);
        break;
      case "success": // two notes, a fifth apart
        this.tone("sine", 659, 659, t, 0.16, 0.12);
        this.tone("sine", 988, 988, t + 0.11, 0.22, 0.12);
        break;
      case "error":
        this.tone("square", 110, 100, t, 0.16, 0.09);
        break;
      case "switch": // a glass chime
        this.tone("sine", 1320, 1320, t, 0.09, 0.07);
        this.tone("sine", 1980, 1980, t + 0.02, 0.07, 0.04);
        break;
    }
  }
}

export const soundEngine = new SoundEngine();
