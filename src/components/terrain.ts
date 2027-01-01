// A procedural contour map, drawn into a canvas. Deterministic, so the
// terrain is the same on every load and in both themes; only the colours
// come from the theme (tokens.css: --terrain-low, --terrain-high, --terrain-line).
//
//            low ───────────────► high
//   valleys: the page's own graphite     ridges: one step lighter
//   contour line wherever the height crosses a level

const LEVELS = 22;
const FEATURES = 3.1; // how many landforms fit across the viewport
const GRID = 4; // px between height samples; everything between is interpolated
const LINE_PX = 0.8; // half-width of a contour line

function hash(x: number, y: number, seed: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number, seed: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash(x0, y0, seed);
  const b = hash(x0 + 1, y0, seed);
  const c = hash(x0, y0 + 1, seed);
  const d = hash(x0 + 1, y0 + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(x: number, y: number, seed: number, octaves: number) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * noise(x * freq, y * freq, seed + o * 101);
    norm += amp;
    amp *= 0.5;
    freq *= 2.07;
  }
  return sum / norm;
}

/** Height in [0, 1]: rolling ground everywhere, ridged mountains where a slow mask allows. */
function height(u: number, v: number) {
  const x = u * FEATURES;
  const y = v * FEATURES;
  const ground = fbm(x, y, 11, 4);
  const ridge = 1 - Math.abs(2 * fbm(x * 1.9, y * 1.9, 73, 4) - 1);
  const mask = Math.min(1, Math.max(0, (fbm(x * 0.7, y * 0.7, 29, 2) - 0.44) * 3.4));
  return ground * 0.7 + Math.pow(ridge, 1.6) * mask * 0.3;
}

function rgba(context: CanvasRenderingContext2D, css: string) {
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

/** Paints the terrain. `budget` caps how many pixels are computed, so a phone (or the lite tier) pays less. */
export function paintTerrain(canvas: HTMLCanvasElement, budget: number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const styles = getComputedStyle(document.documentElement);
  const css = (name: string) => styles.getPropertyValue(name).trim();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = Math.max(1, Math.round(canvas.clientWidth * dpr));
  let h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  const fit = Math.min(1, Math.sqrt(budget / (w * h)));
  w = Math.round(w * fit);
  h = Math.round(h * fit);
  canvas.width = w;
  canvas.height = h;

  const swatch = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!swatch) return;
  const low = rgba(swatch, css("--terrain-low"));
  const high = rgba(swatch, css("--terrain-high"));
  const line = rgba(swatch, css("--terrain-line"));

  // One colour per level, valleys to ridges.
  const tones: [number, number, number][] = [];
  for (let i = 0; i < LEVELS; i++) {
    const t = i / (LEVELS - 1);
    tones.push([
      low[0] + (high[0] - low[0]) * t,
      low[1] + (high[1] - low[1]) * t,
      low[2] + (high[2] - low[2]) * t,
    ]);
  }

  const aspect = w / h;
  const gw = Math.ceil(w / GRID) + 2;
  const gh = Math.ceil(h / GRID) + 2;
  const grid = new Float32Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) {
    for (let gx = 0; gx < gw; gx++) grid[gy * gw + gx] = height((gx * GRID) / w * aspect, (gy * GRID) / h);
  }

  const image = context.createImageData(w, h);
  const data = image.data;
  for (let py = 0; py < h; py++) {
    const gy = py / GRID;
    const y0 = Math.floor(gy);
    const fy = gy - y0;
    for (let px = 0; px < w; px++) {
      const gx = px / GRID;
      const x0 = Math.floor(gx);
      const fx = gx - x0;
      const a = grid[y0 * gw + x0];
      const b = grid[y0 * gw + x0 + 1];
      const c = grid[(y0 + 1) * gw + x0];
      const d = grid[(y0 + 1) * gw + x0 + 1];
      const t = (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;

      // Distance to the nearest contour, in pixels, from the local slope.
      const slopeX = ((b - a) * (1 - fy) + (d - c) * fy) / GRID;
      const slopeY = ((c - a) * (1 - fx) + (d - b) * fx) / GRID;
      const slope = Math.hypot(slopeX, slopeY) * LEVELS;
      const scaled = t * LEVELS;
      const toLine = Math.min(scaled - Math.floor(scaled), 1 - (scaled - Math.floor(scaled)));
      const ink = Math.max(0, 1 - toLine / (slope || 1e-6) / LINE_PX) * line[3];

      const tone = tones[Math.min(LEVELS - 1, Math.floor(scaled))];
      const i = (py * w + px) * 4;
      data[i] = tone[0] * (1 - ink) + line[0] * ink;
      data[i + 1] = tone[1] * (1 - ink) + line[1] * ink;
      data[i + 2] = tone[2] * (1 - ink) + line[2] * ink;
      data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
}
