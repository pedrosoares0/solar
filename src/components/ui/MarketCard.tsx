"use client";

// Market Card by Louis Studios — adapted with obsidian & brushed metallic gold surface support for W Upper Energy.

import * as React from "react";

export interface MarketCardProps {
  data?: number[];
  value?: string;
  format?: (value: number) => string;
  label?: string;
  prefixLabel?: string;
  deltaLabel?: string;
  deltaOverride?: string;
  deltaMode?: "previous" | "first";
  deltaWords?: {
    up: string;
    down: string;
    flat: string;
  };
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  onHoverChange?: (index: number | null) => void;
  accent?: string;
  cardColor?: string;
  textColor?: string;
  lineColor?: string;
  downColor?: string;
  upColor?: string;
  background?: string;
  theme?: "light" | "dark";
  fill?: number;
  interactive?: boolean;
  revealed?: boolean;
  menu?: boolean;
  onMenu?: () => void;
  font?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const CW = 499;
const CH = 203;
const RADIUS = 26;
const FILL_TALL = 0.96;
const DEFAULT_FONT =
  '"Host Grotesk Variable", "Inter Variable", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
const DEFAULT_DATA = [
  10.57, 11.2, 11.84, 11.83, 11.49, 11.35, 11.75, 12.24, 12.3, 12, 11.76,
  12.05, 12.67, 12.83, 12.47, 11.78,
];

const X0F = 0.5;
const X1F = 1.01;
const YTOPF = 0.42;
const YBOTF = 0.88;
const TENSION = 1.15;
const LINE_W = 5.6;
const RING_R = 7;
const RING_W = 3.8;

const BASE = 0.8555;
const PAD_X = 26.5;
const LABEL_SIZE = 15.5;
const LABEL_BASE = 33;
const FIG_SIZE = 64;
const FIG_BASE = 128;
const FIG_TRACK = -0.025;
const FIG_CURRENCY_KERN = 0.02;
const CAP_SIZE = 12.2;
const CAP_LH = 15;
const CAP_BASE = 171;
const CHIP_SIZE = 11;
const CHIP_H = 23;
const CHIP_GAP = 27;

const figSizeFor = (text: string) => {
  const len = text.length;
  if (len >= 10) return FIG_SIZE * 0.64;
  if (len >= 8) return FIG_SIZE * 0.74;
  if (len >= 7) return FIG_SIZE * 0.84;
  return FIG_SIZE;
};

const GX = 18;
const GY = 8;
const GLOW_T = [
  0.2, -0.052, -0.017, -0.038, 0.07, 0.249, 0.487, 0.647, 0.886, 1.019, 0.998,
  1.008, 1.005, 1.004, 1.001, 1.002, 0.999, 0.999, 0.012, 0.096, 0.12, 0.171,
  0.243, 0.31, 0.573, 0.7, 0.85, 0.933, 0.948, 0.95, 0.957, 0.966, 0.979, 0.99,
  0.996, 0.999, 0.133, 0.126, 0.154, 0.171, 0.234, 0.261, 0.415, 0.619, 0.699,
  0.772, 0.793, 0.81, 0.83, 0.865, 0.913, 0.949, 0.981, 0.997, 0.072, 0.103,
  0.128, 0.162, 0.212, 0.27, 0.357, 0.487, 0.576, 0.61, 0.619, 0.637, 0.672,
  0.718, 0.79, 0.89, 0.947, 0.978, 0.088, 0.089, 0.108, 0.136, 0.175, 0.218,
  0.278, 0.35, 0.413, 0.461, 0.456, 0.495, 0.547, 0.612, 0.694, 0.815, 0.914,
  0.98, 0.098, 0.087, 0.097, 0.111, 0.133, 0.159, 0.188, 0.22, 0.254, 0.29,
  0.325, 0.386, 0.498, 0.544, 0.668, 0.722, 0.787, 1.016, 0.042, 0.076, 0.073,
  0.075, 0.078, 0.086, 0.101, 0.149, 0.186, 0.23, 0.27, 0.439, 0.517, 0.567,
  0.667, 0.726, 0.861, 1.032, 0.12, -0.029, 0.017, -0.004, 0.004, 0, -0.008,
  -0.017, -0.013, 0.046, 0.121, 0.369, 0.442, 0.595, 0.659, 0.736, 0.809, 0.931,
];

const DARK_RAMP = [
  [-18.9, 1.328, 1.248],
  [-13.8, 1.357, 1.165],
  [-6.9, 1.315, 1.15],
  [-2.4, 1.27, 1.08],
  [0, 1.08, 0.98],
  [1.5, 0.93, 0.9],
  [3.5, 0.86, 0.8],
  [4, 0.751, 0.657],
  [5.3, 0.731, 0.478],
  [4.6, 0.624, 0.362],
  [8.6, 0.434, 0.279],
];

const T_END = 1.65;
const BREATH_PERIOD = 5.4;
const HALO_PERIOD = 2.6;

type RGB = [number, number, number];

function parseColor(input: string, fallback: RGB): RGB {
  const s = (input || "").trim().toLowerCase();
  let m = /^#([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4)
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  m = /^rgba?\(([^)]+)\)$/.exec(s);
  if (m) {
    const p = m[1]
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map((v) => (v.endsWith("%") ? parseFloat(v) * 2.55 : parseFloat(v)));
    if (p.length >= 3 && p.slice(0, 3).every((v) => isFinite(v)))
      return [p[0], p[1], p[2]];
  }
  return fallback;
}

function rgbToHsl([r, g, b]: RGB): [number, number, number] {
  const R = r / 255,
    G = g / 255,
    B = b / 255;
  const mx = Math.max(R, G, B),
    mn = Math.min(R, G, B);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h =
    mx === R
      ? (G - B) / d + (G < B ? 6 : 0)
      : mx === G
      ? (B - R) / d + 2
      : (R - G) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): RGB {
  h = ((h % 360) + 360) % 360;
  s = Math.min(1, Math.max(0, s));
  l = Math.min(1, Math.max(0, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
      ? [x, c, 0]
      : h < 180
      ? [0, c, x]
      : h < 240
      ? [0, x, c]
      : h < 300
      ? [x, 0, c]
      : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

const mixRgb = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = (c: RGB, a = 1) =>
  `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${+a.toFixed(4)})`;
const clamp = (v: number, a: number, b: number) =>
  v < a ? a : v > b ? b : v;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
const backOut = (t: number) => {
  const c1 = 1.5,
    c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

interface Curve {
  pts: { x: number; y: number }[];
  bez: { x1: number; y1: number; x2: number; y2: number }[];
  lens: number[];
  total: number;
  lo: number;
  hi: number;
}

function buildCurve(data: number[]): Curve {
  const n = data.length;
  const inner = n > 3 ? data.slice(1, -1) : data;
  let mn = Math.min(...inner),
    mx = Math.max(...inner);
  if (!(mx > mn)) {
    mn -= 1;
    mx += 1;
  }
  const x0 = X0F * CW,
    x1 = X1F * CW;
  const yt = YTOPF * CH,
    yb = YBOTF * CH;
  const pts = data.map((v, i) => ({
    x: n > 1 ? x0 + ((x1 - x0) * i) / (n - 1) : (x0 + x1) / 2,
    y: yb - ((v - mn) / (mx - mn)) * (yb - yt),
  }));
  const tan = pts.map((_p, i) => {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(n - 1, i + 1)];
    const k = i === 0 || i === n - 1 ? TENSION : TENSION / 2;
    return { x: (b.x - a.x) * k, y: (b.y - a.y) * k };
  });
  const bez = [] as Curve["bez"];
  const lens = [0];
  for (let i = 0; i < n - 1; i++) {
    const p = pts[i],
      q = pts[i + 1];
    const b = {
      x1: p.x + tan[i].x / 3,
      y1: p.y + tan[i].y / 3,
      x2: q.x - tan[i + 1].x / 3,
      y2: q.y - tan[i + 1].y / 3,
    };
    bez.push(b);
    let L = 0,
      px = p.x,
      py = p.y;
    for (let s = 1; s <= 24; s++) {
      const [x, y] = bezAt(p.x, p.y, b, q.x, q.y, s / 24);
      L += Math.hypot(x - px, y - py);
      px = x;
      py = y;
    }
    lens.push(lens[i] + L);
  }
  const margin = RING_R + RING_W / 2 + 2;
  let lo = 0,
    hi = n - 1;
  const inside = (p: { x: number; y: number }) =>
    p.x >= margin && p.x <= CW - margin && p.y >= margin && p.y <= CH - margin;
  while (lo < n - 1 && !inside(pts[lo])) lo++;
  while (hi > lo && !inside(pts[hi])) hi--;
  return { pts, bez, lens, total: lens[n - 1] || 0, lo, hi };
}

function bezAt(
  px: number,
  py: number,
  b: { x1: number; y1: number; x2: number; y2: number },
  qx: number,
  qy: number,
  t: number
): [number, number] {
  const u = 1 - t;
  const a = u * u * u,
    c = 3 * u * u * t,
    d = 3 * u * t * t,
    e = t * t * t;
  return [
    a * px + c * b.x1 + d * b.x2 + e * qx,
    a * py + c * b.y1 + d * b.y2 + e * qy,
  ];
}

function curveAt(c: Curve, f: number): [number, number] {
  const n = c.pts.length;
  if (n === 1) return [c.pts[0].x, c.pts[0].y];
  const i = clamp(Math.floor(f), 0, n - 2);
  const t = clamp(f - i, 0, 1);
  const p = c.pts[i],
    q = c.pts[i + 1];
  return bezAt(p.x, p.y, c.bez[i], q.x, q.y, t);
}

function arcAt(c: Curve, f: number): number {
  const n = c.pts.length;
  if (n < 2) return 0;
  const i = clamp(Math.floor(f), 0, n - 2);
  const t = clamp(f - i, 0, 1);
  return c.lens[i] + (c.lens[i + 1] - c.lens[i]) * t;
}

function tracePath(ctx: CanvasRenderingContext2D, c: Curve) {
  const p = c.pts;
  ctx.beginPath();
  ctx.moveTo(p[0].x, p[0].y);
  for (let i = 0; i < p.length - 1; i++)
    ctx.bezierCurveTo(
      c.bez[i].x1,
      c.bez[i].y1,
      c.bez[i].x2,
      c.bez[i].y2,
      p[i + 1].x,
      p[i + 1].y
    );
}

function crWeights(t: number, out: Float32Array, o: number) {
  const t2 = t * t,
    t3 = t2 * t;
  out[o] = -0.5 * t3 + t2 - 0.5 * t;
  out[o + 1] = 1.5 * t3 - 2.5 * t2 + 1;
  out[o + 2] = -1.5 * t3 + 2 * t2 + 0.5 * t;
  out[o + 3] = 0.5 * t3 - 0.5 * t2;
}

class Field {
  w = 0;
  h = 0;
  img: ImageData | null = null;
  tmap = new Float32Array(0);
  mxCached = -1;
  lut = new Float32Array(0);
  cardRgb: RGB = [255, 255, 255];
  isLight = true;
  key = "";

  resize(w: number, h: number) {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.img = new ImageData(w, h);
    this.tmap = new Float32Array(w * h);
    this.mxCached = -1;
    this.key = "";
  }

  palette(accent: RGB, card: RGB, isLight: boolean) {
    const key =
      accent.join(",") + "|" + card.join(",") + "|" + isLight + "|" + this.h;
    if (key === this.key) return;
    this.key = key;
    this.cardRgb = card;
    this.isLight = isLight;

    const N = 512;
    this.lut = new Float32Array(N * 3);

    if (isLight) {
      // Soft luminous green-lime wash fading cleanly into crisp white card surface
      const strong = mixRgb(card, accent, 0.58);
      const mid = mixRgb(card, accent, 0.34);
      const pale = mixRgb(card, accent, 0.14);
      const stops: RGB[] = [strong, mid, pale, card];
      for (let i = 0; i < N; i++) {
        const f = (i / (N - 1)) * (stops.length - 1);
        const j = Math.min(stops.length - 2, Math.floor(f));
        const c = mixRgb(stops[j], stops[j + 1], f - j);
        this.lut[i * 3] = c[0];
        this.lut[i * 3 + 1] = c[1];
        this.lut[i * 3 + 2] = c[2];
      }
    } else {
      const [h, s, l] = rgbToHsl(accent);
      const stops = DARK_RAMP.map(([dh, ks, kl]) =>
        hslToRgb(h + dh, s * ks, l * kl)
      );
      for (let i = 0; i < N; i++) {
        const f = (i / (N - 1)) * (stops.length - 1);
        const j = Math.min(stops.length - 2, Math.floor(f));
        const c = mixRgb(stops[j], stops[j + 1], f - j);
        this.lut[i * 3] = c[0];
        this.lut[i * 3 + 1] = c[1];
        this.lut[i * 3 + 2] = c[2];
      }
    }
    this.mxCached = -1;
  }

  layout(mx: number) {
    if (Math.abs(mx - this.mxCached) < 0.02) return;
    this.mxCached = mx;
    const { w, h, tmap } = this;
    const wx = new Float32Array(w * 4);
    const ix = new Int32Array(w);
    for (let x = 0; x < w; x++) {
      const cx = ((x + 0.5) / w) * CW;
      const gx = clamp(cx / Math.max(mx, 1), 0, 1) * (GX - 1);
      const i = Math.min(GX - 2, Math.floor(gx));
      ix[x] = i;
      crWeights(gx - i, wx, x * 4);
    }
    const wy = new Float32Array(4);
    for (let y = 0; y < h; y++) {
      const gy = ((y + 0.5) / h) * (GY - 1);
      const j = Math.min(GY - 2, Math.floor(gy));
      crWeights(gy - j, wy, 0);
      const rows = [Math.max(0, j - 1), j, j + 1, Math.min(GY - 1, j + 2)];
      for (let x = 0; x < w; x++) {
        const i = ix[x];
        const c0 = Math.max(0, i - 1),
          c1 = i,
          c2 = i + 1,
          c3 = Math.min(GX - 1, i + 2);
        const o = x * 4;
        let t = 0;
        for (let b = 0; b < 4; b++) {
          const r = rows[b] * GX;
          t +=
            wy[b] *
            (wx[o] * GLOW_T[r + c0] +
              wx[o + 1] * GLOW_T[r + c1] +
              wx[o + 2] * GLOW_T[r + c2] +
              wx[o + 3] * GLOW_T[r + c3]);
        }
        tmap[y * w + x] = t;
      }
    }
  }

  paint(mx: number, glow: number, breath: number, seedFrame: number) {
    const { w, h, tmap, lut, img, cardRgb } = this;
    if (!img) return;
    const d = img.data;
    const lift = (1 - glow) * 1.1;
    const tb = 1 + breath;
    let seed = (seedFrame * 2654435761) >>> 0;
    const s0 = cardRgb[0],
      s1 = cardRgb[1],
      s2 = cardRgb[2];

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px0 = (x / w) * CW,
          px1 = ((x + 1) / w) * CW;
        const cov = clamp01((mx - px0) / (px1 - px0));
        let r = s0,
          g = s1,
          b = s2;
        if (cov > 0) {
          let t = tmap[y * w + x] * tb + lift;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          const k = Math.round(t * 511) * 3;
          const pr = lut[k];
          const pg = lut[k + 1];
          const pb = lut[k + 2];
          r = s0 + (pr - s0) * cov;
          g = s1 + (pg - s1) * cov;
          b = s2 + (pb - s2) * cov;
        }
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const n = (seed / 4294967296 - 0.5) * 0.8;
        const o = (y * w + x) * 4;
        d[o] = clamp(r + n, 0, 255);
        d[o + 1] = clamp(g + n, 0, 255);
        d[o + 2] = clamp(b + n, 0, 255);
        d[o + 3] = 255;
      }
    }
  }
}

interface Col {
  el: HTMLSpanElement;
  stack: HTMLSpanElement | null;
  cells: HTMLSpanElement[];
  ch: string;
  digit: number;
  p: number;
  v: number;
  w: number;
  mode: number;
  t: number;
  base: number;
  slotW: number;
  next: string | null;
  kNext: string | null | undefined;
  kOff: number;
  lo: number;
  fade: number;
  grow: number;
  lift: number;
  a0: number;
  g0: number;
  l0: number;
  key: string;
}

const ROLL_IO = 0.42;
const rowAlpha = (d: number) => 1 - smooth(0.4, 0.64, Math.abs(d));

function placeKeys(chars: string[]): string[] {
  const keys: string[] = new Array(chars.length);
  const isD = (c: string | undefined) =>
    c !== undefined && c >= "0" && c <= "9";
  let run = 0;
  for (let i = 0; i < chars.length; ) {
    if (!isD(chars[i])) {
      keys[i] = run + ":" + chars[i];
      i++;
      continue;
    }
    let j = i;
    while (
      j < chars.length &&
      (isD(chars[j]) ||
        ((chars[j] === "." || chars[j] === ",") && isD(chars[j + 1])))
    )
      j++;
    const dots: number[] = [];
    for (let k = i; k < j; k++) if (chars[k] === ".") dots.push(k);
    const point = dots.length === 1 ? dots[0] : j;
    let place = 0;
    for (let k = Math.min(point, j) - 1; k >= i; k--) {
      if (isD(chars[k])) keys[k] = run + "i" + place++;
      else keys[k] = run + "g" + place;
    }
    let frac = 0;
    for (let k = point; k < j; k++)
      keys[k] =
        k === point
          ? run + "."
          : isD(chars[k])
          ? run + "f" + ++frac
          : run + "h" + frac;
    run++;
    i = j;
  }
  return keys;
}

class Roller {
  root: HTMLElement;
  cols: Col[] = [];
  text = "";
  font = "";
  size = 0;
  track = 0;
  widths: Record<string, number> = {};
  measure: CanvasRenderingContext2D | null = null;
  currencyKern: number;
  kerns: Record<string, number> = {};

  constructor(root: HTMLElement, currencyKern = 0) {
    this.root = root;
    this.currencyKern = currencyKern;
  }

  private adv(text: string) {
    if (this.widths[text] === undefined) {
      if (!this.measure)
        this.measure = document.createElement("canvas").getContext("2d");
      const m = this.measure;
      if (m) {
        m.font = this.font;
        this.widths[text] = m.measureText(text).width;
      } else this.widths[text] = this.size * 0.6 * text.length;
    }
    return this.widths[text];
  }

  private slot(ch: string, next: string | null) {
    let w = this.adv(ch) + this.track;
    if (next !== null) {
      const key = ch + next;
      if (this.kerns[key] === undefined)
        this.kerns[key] = this.adv(key) - this.adv(ch) - this.adv(next);
      w += this.kerns[key];
      if (/[$£€¥₹#]/.test(ch) && next >= "0" && next <= "9")
        w += this.currencyKern * this.size;
    }
    return w;
  }

  private rollW(lo: number, fr: number, next: string | null) {
    const a = this.slot(String(lo % 10), next);
    return fr > 0 ? a + (this.slot(String((lo + 1) % 10), next) - a) * fr : a;
  }

  setFont(font: string, size: number, track: number) {
    if (font === this.font && size === this.size && track === this.track)
      return;
    this.font = font;
    this.size = size;
    this.track = track;
    this.widths = {};
    this.kerns = {};
    this.layout(true);
  }

  private layout(snap: boolean) {
    const kept = this.cols.filter((c) => c.mode !== -1);
    kept.forEach((c, i) => {
      c.next = i + 1 < kept.length ? kept[i + 1].ch : null;
    });
    for (const c of this.cols) {
      if (c.mode === -1) c.next = null;
      c.base = this.slot(c.ch, c.next);
      if (snap) {
        c.slotW = c.base;
        c.kNext = c.next;
        c.kOff = 0;
        const w = c.slotW * (c.mode === 1 ? 0 : 1);
        c.w = w;
        c.el.style.width = w + "px";
      }
    }
  }

  private makeCol(ch: string, p: number): Col {
    const el = document.createElement("span");
    el.style.display = "inline-block";
    el.style.position = "relative";
    el.style.height = "1em";
    el.style.lineHeight = "1em";
    el.style.verticalAlign = "top";
    el.style.whiteSpace = "pre";
    el.setAttribute("aria-hidden", "true");
    const isDigit = ch >= "0" && ch <= "9";
    let stack: HTMLSpanElement | null = null;
    const cells: HTMLSpanElement[] = [];
    if (isDigit) {
      const win = document.createElement("span");
      win.style.position = "absolute";
      win.style.left = "-0.3em";
      win.style.right = "-0.3em";
      win.style.top = "-0.2em";
      win.style.height = "1.35em";
      win.style.lineHeight = "1em";
      win.style.overflow = "hidden";
      win.style.display = "block";
      const mask =
        "linear-gradient(180deg, transparent 0%, #000 24%, #000 81%, transparent 98%)";
      win.style.maskImage = mask;
      win.style.setProperty("-webkit-mask-image", mask);
      win.style.maskRepeat = "no-repeat";
      win.style.setProperty("-webkit-mask-repeat", "no-repeat");
      el.appendChild(win);
      stack = document.createElement("span");
      stack.style.position = "absolute";
      stack.style.left = "0.3em";
      stack.style.top = "0.2em";
      stack.style.display = "block";
      stack.style.lineHeight = "1em";
      stack.style.willChange = "transform";
      for (let k = 0; k <= 10; k++) {
        const d = document.createElement("span");
        d.style.display = "block";
        d.style.height = "1em";
        d.style.lineHeight = "1em";
        d.style.opacity = "0";
        d.appendChild(document.createTextNode(String(k % 10)));
        cells.push(d);
        stack.appendChild(d);
      }
      win.appendChild(stack);
    } else {
      el.textContent = ch;
    }
    return {
      el,
      stack,
      cells,
      ch,
      digit: isDigit ? +ch : -1,
      p,
      v: 0,
      w: 0,
      mode: 0,
      t: 1,
      base: 0,
      slotW: 0,
      next: null,
      kNext: undefined,
      kOff: 0,
      lo: -1,
      fade: 1,
      grow: 1,
      lift: 0,
      a0: 1,
      g0: 1,
      l0: 0,
      key: ch,
    };
  }

  set(text: string, instant: boolean) {
    if (text === this.text) return;
    this.text = text;
    const chars = Array.from(text);
    const keys = placeKeys(chars);
    if (instant || !this.cols.some((c) => c.mode !== -1)) {
      this.root.textContent = "";
      this.cols = chars.map((ch, i) => {
        const c = this.makeCol(ch, ch >= "0" && ch <= "9" ? +ch : -1);
        c.key = keys[i];
        this.root.appendChild(c.el);
        return c;
      });
      this.layout(true);
      return;
    }
    const live = this.cols.filter((c) => c.mode !== -1);
    const n = live.length,
      m = chars.length;
    const L: number[][] = [];
    for (let i = 0; i <= n; i++) L.push(new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--)
      for (let k = m - 1; k >= 0; k--) {
        L[i][k] =
          live[i].key === keys[k]
            ? L[i + 1][k + 1] + 1
            : Math.max(L[i + 1][k], L[i][k + 1]);
      }
    const pairOf = new Map<number, Col>();
    const kept = new Set<Col>();
    for (let i = 0, k = 0; i < n && k < m; ) {
      if (live[i].key === keys[k]) {
        pairOf.set(k, live[i]);
        kept.add(live[i]);
        i++;
        k++;
      } else if (L[i + 1][k] >= L[i][k + 1]) i++;
      else k++;
    }
    for (const c of live) {
      if (kept.has(c)) continue;
      c.a0 = c.fade;
      c.g0 = c.grow;
      c.l0 = c.lift;
      c.mode = -1;
      c.t = 0;
    }
    const entering: Col[] = [];
    for (let k = m - 1, anchor: HTMLElement | null = null; k >= 0; k--) {
      const ch = chars[k];
      const old = pairOf.get(k);
      if (old) {
        old.ch = ch;
        if (old.digit >= 0) old.digit = +ch;
        anchor = old.el;
        continue;
      }
      const c = this.makeCol(ch, ch >= "0" && ch <= "9" ? +ch : -1);
      c.key = keys[k];
      c.mode = 1;
      c.t = 0;
      c.fade = 0;
      c.grow = 0;
      c.el.style.width = "0px";
      c.el.style.opacity = "0";
      this.root.insertBefore(c.el, anchor);
      anchor = c.el;
      entering.push(c);
    }
    const byEl = new Map<Element, Col>();
    for (const c of [...this.cols, ...entering]) byEl.set(c.el, c);
    this.cols = Array.from(this.root.children)
      .map((e) => byEl.get(e))
      .filter((c): c is Col => !!c);
    this.layout(false);
    for (const c of entering) {
      c.slotW = c.base;
      c.kNext = c.next;
    }
  }

  step(dt: number, intro: number, instant: boolean) {
    const kept = this.cols.filter((c) => c.mode !== -1);
    const digits = kept.filter((c) => c.digit >= 0).length;
    let di = 0;
    const done: Col[] = [];
    const settle = instant ? 1 : 1 - Math.exp(-dt * 9);
    for (const c of this.cols) {
      if (c.mode !== 0) {
        c.t = instant ? 1 : Math.min(1, c.t + dt / ROLL_IO);
        if (c.mode === 1) {
          const u = easeOut(clamp01((c.t - 0.4) / 0.6));
          c.grow = easeInOut(clamp01(c.t / 0.55));
          c.fade = u;
          c.lift = 0.3 * (1 - u);
          if (c.t >= 1) {
            c.mode = 0;
            c.grow = 1;
            c.fade = 1;
            c.lift = 0;
          }
        } else {
          const u = easeOut(clamp01(c.t / 0.45));
          c.fade = c.a0 * (1 - u);
          c.grow = c.g0 * (1 - easeInOut(clamp01((c.t - 0.3) / 0.7)));
          c.lift = c.l0 + (-0.3 - c.l0) * u;
          if (c.t >= 1) done.push(c);
        }
        c.el.style.transform = `translate3d(0, ${c.lift.toFixed(4)}em, 0)`;
      } else if (c.el.style.transform) c.el.style.transform = "";
      let alpha: number;
      let full: number;
      if (c.digit < 0) {
        c.slotW = c.slotW + (c.base - c.slotW) * settle;
        if (Math.abs(c.slotW - c.base) < 0.01) c.slotW = c.base;
        full = c.slotW;
        alpha = clamp01(intro * 1.6 - 0.1);
        const w = full * c.grow;
        const indent = (w - full) / 2;
        const ind = Math.abs(indent) < 0.01 ? "" : indent.toFixed(2) + "px";
        if (c.el.style.textIndent !== ind) c.el.style.textIndent = ind;
      } else {
        if (c.mode !== -1) {
          const goal = c.digit + Math.round((c.p - c.digit) / 10) * 10;
          if (instant) {
            c.p = goal;
            c.v = 0;
          } else {
            const k = 160,
              damp = 2 * Math.sqrt(k);
            const n = Math.max(1, Math.ceil(dt / 0.0175));
            const h = dt / n;
            for (let q = 0; q < n; q++) {
              c.v += (-(c.p - goal) * k - c.v * damp) * h;
              c.p += c.v * h;
            }
            if (Math.abs(c.p - goal) < 1e-4 && Math.abs(c.v) < 1e-3) {
              c.p = goal;
              c.v = 0;
            }
          }
        }
        const stag =
          digits > 1 ? (Math.min(di, digits - 1) / (digits - 1)) * 0.22 : 0;
        const local = clamp01((intro - stag) / (1 - 0.22));
        const shown = c.p - (1 - easeOutQuart(local)) * 12;
        let pm = ((shown % 10) + 10) % 10;
        if (pm > 9.99995) pm = 0;
        let lo = Math.floor(pm);
        let fr = pm - lo;
        if (fr > 0.99995) {
          lo = (lo + 1) % 10;
          fr = 0;
          pm = lo;
        }
        const raw = this.rollW(lo, fr, c.next);
        if (c.next !== c.kNext) {
          if (c.kNext !== undefined && !instant)
            c.kOff += this.rollW(lo, fr, c.kNext) - raw;
          c.kNext = c.next;
        }
        c.kOff = instant ? 0 : c.kOff * (1 - settle);
        if (Math.abs(c.kOff) < 0.01) c.kOff = 0;
        full = raw + c.kOff;
        const colW = full * c.grow;
        if (c.stack) {
          c.stack.style.transform = `translate3d(0, ${(-pm).toFixed(4)}em, 0)`;
          if (c.lo !== lo) {
            if (c.lo >= 0) {
              c.cells[c.lo].style.opacity = "0";
              c.cells[c.lo + 1].style.opacity = "0";
            }
            c.lo = lo;
          }
          for (let k = lo; k <= lo + 1; k++) {
            const d = k - pm;
            const cell = c.cells[k];
            const x = (colW - this.slot(String(k % 10), c.next)) / 2;
            const a = rowAlpha(d);
            cell.style.opacity = a > 0.002 ? a.toFixed(3) : "0";
            cell.style.transform =
              Math.abs(x) < 0.01 ? "" : `translate3d(${x.toFixed(2)}px, 0, 0)`;
          }
        }
        alpha = clamp01(local * 2.2);
        if (c.mode !== -1) di++;
      }
      const w = full * c.grow;
      if (Math.abs(w - c.w) > 0.01) {
        c.w = w;
        c.el.style.width = w + "px";
      }
      c.el.style.opacity = String(alpha * c.fade);
    }
    if (done.length) {
      for (const c of done) c.el.remove();
      this.cols = this.cols.filter((c) => !done.includes(c));
    }
  }
}

function usePrefersReducedMotion() {
  const [r, setR] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(q.matches);
    on();
    q.addEventListener?.("change", on);
    return () => q.removeEventListener?.("change", on);
  }, []);
  return r;
}

function deltaOf(data: number[], i: number, mode: "previous" | "first") {
  const ref = mode === "first" ? data[0] : data[Math.max(0, i - 1)];
  const v = data[i];
  if (!isFinite(ref) || ref === 0 || !isFinite(v)) return 0;
  return ((v - ref) / Math.abs(ref)) * 100;
}

function fmtDelta(d: number) {
  const r = Math.round(d * 10) / 10;
  if (r === 0) return "0.0%";
  return (r < 0 ? "-" : "+") + Math.abs(r).toFixed(1) + "%";
}

export function MarketCard({
  data = DEFAULT_DATA,
  value = "R$ 7.680",
  format,
  label = "Economia Anual",
  prefixLabel,
  deltaLabel = "de redução na conta de luz.",
  deltaOverride,
  deltaMode = "previous",
  deltaWords = { up: "de economia", down: "de variação", flat: "estável" },
  index,
  defaultIndex,
  onIndexChange,
  onHoverChange,
  accent = "#E5B83B",
  cardColor = "#161815",
  textColor = "#F5F2EB",
  lineColor = "#E5B83B",
  downColor = "#B88616",
  upColor = "#E5B83B",
  background = "transparent",
  theme = "dark",
  fill = 1,
  interactive = false,
  revealed = true,
  font = DEFAULT_FONT,
  children,
  className,
  style,
}: MarketCardProps) {
  const isLight = theme === "light";
  const reduced = usePrefersReducedMotion();
  const series = React.useMemo(
    () =>
      Array.isArray(data) && data.length >= 2
        ? data.map((v) => (isFinite(v) ? v : 0))
        : DEFAULT_DATA,
    [data]
  );
  const curve = React.useMemo(() => buildCurve(series), [series]);
  const restDefault = defaultIndex ?? Math.round((series.length - 1) * 0.5);
  const [selfIndex, setSelfIndex] = React.useState(() =>
    clamp(Math.round(restDefault), curve.lo, curve.hi)
  );
  const selected = clamp(index ?? selfIndex, curve.lo, curve.hi);
  const [shown, setShown] = React.useState(Math.round(selected));
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  const rootRef = React.useRef<HTMLDivElement>(null);
  const fieldRef = React.useRef<HTMLCanvasElement>(null);
  const mainRef = React.useRef<HTMLCanvasElement>(null);
  const figRef = React.useRef<HTMLDivElement>(null);
  const chipRef = React.useRef<HTMLDivElement>(null);
  const chipTextRef = React.useRef<HTMLSpanElement>(null);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const capRef = React.useRef<HTMLDivElement>(null);
  const kickRef = React.useRef<() => void>(() => {});

  const accentRgb = parseColor(accent, [245, 122, 35]);
  const cardRgb = parseColor(cardColor, [244, 236, 226]);
  const textRgb = parseColor(textColor, [15, 20, 18]);
  const lineRgb = parseColor(lineColor, [247, 64, 27]);
  const downRgb = parseColor(downColor, [247, 64, 27]);
  const upRgb = parseColor(upColor, [245, 122, 35]);

  const delta = deltaOf(series, clamp(shown, 0, series.length - 1), deltaMode);
  const deltaText = deltaOverride ?? fmtDelta(delta);
  const negative = !deltaOverride && Math.round(delta * 10) < 0;
  const deltaRgb = negative ? downRgb : upRgb;
  const figure = format
    ? format(series[clamp(shown, 0, series.length - 1)])
    : value;
  const word = deltaOverride
    ? ""
    : Math.round(delta * 10) === 0
    ? deltaWords.flat
    : negative
    ? deltaWords.down
    : deltaWords.up;

  const live = React.useRef({
    curve,
    series,
    selected,
    hover: null as number | null,
    reduced,
    revealed,
    interactive,
    accentRgb,
    cardRgb,
    textRgb,
    lineRgb,
    deltaRgb,
    figure,
    deltaText,
    size,
    font,
    isLight,
    onHoverChange,
  });
  live.current = {
    ...live.current,
    curve,
    series,
    selected,
    reduced,
    revealed,
    interactive,
    accentRgb,
    cardRgb,
    textRgb,
    lineRgb,
    deltaRgb,
    figure,
    deltaText,
    size,
    font,
    isLight,
    onHoverChange,
  };

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const read = () => {
      const r = el.getBoundingClientRect();
      setSize((s) =>
        Math.abs(s.w - r.width) < 0.5 && Math.abs(s.h - r.height) < 0.5
          ? s
          : { w: r.width, h: r.height }
      );
    };
    read();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", read);
      return () => window.removeEventListener("resize", read);
    }
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const f = clamp(fill, 0.3, 1);
  const availW = Math.max(0, size.w - 4);
  const cw = Math.max(
    0,
    Math.min(size.w * f, availW, size.h * Math.min(f, FILL_TALL) * (CW / CH))
  );
  const ch = (cw * CH) / CW;
  const s = cw / CW;
  const left = (size.w - cw) / 2;
  const top = (size.h - ch) / 2;
  const labelPx = Math.max(11, LABEL_SIZE * s);
  const prefixPx = Math.max(10.5, 11.5 * s);
  const figPx = figSizeFor(figure) * s;
  const capPx = Math.max(11, CAP_SIZE * s);
  const capLh = capPx * (CAP_LH / CAP_SIZE);
  const chipPx = Math.max(11, CHIP_SIZE * s);

  const shownRef = React.useRef(shown);
  shownRef.current = shown;

  React.useEffect(() => {
    const root = rootRef.current,
      fieldCv = fieldRef.current,
      mainCv = mainRef.current,
      figEl = figRef.current,
      chipEl = chipRef.current,
      chipTxt = chipTextRef.current;
    if (!root || !fieldCv || !mainCv || !figEl || !chipEl || !chipTxt) return;
    const fctx = fieldCv.getContext("2d");
    const ctx = mainCv.getContext("2d");
    if (!fctx || !ctx) return;
    const field = new Field();
    const fig = new Roller(figEl, FIG_CURRENCY_KERN);
    const chipRoll = new Roller(chipTxt);
    const st = {
      idx: live.current.selected as number,
      vel: 0,
      rt: live.current.reduced ? T_END : 0,
      last: -1,
      start: performance.now(),
      raf: 0,
      visible: true,
      frame: 0,
      lastShown: shownRef.current,
    };

    const frame = () => {
      st.raf = 0;
      const L = live.current;
      const now = performance.now();
      const dt = st.last < 0 ? 0 : clamp((now - st.last) / 1000, 0, 0.05);
      st.last = now;
      st.frame++;
      const reduced = L.reduced;
      const time = (now - st.start) / 1000;

      if (reduced) st.rt = L.revealed ? T_END : 0;
      else if (L.revealed) st.rt = Math.min(T_END, st.rt + dt);
      else st.rt = Math.max(0, st.rt - dt * 1.7);
      const rt = st.rt;

      const c = L.curve;
      const target = clamp(L.hover ?? L.selected, c.lo, c.hi);
      if (reduced) {
        st.idx = target;
        st.vel = 0;
      } else {
        const k = 120,
          damp = 2 * Math.sqrt(k) * 1.02;
        st.vel += (-(st.idx - target) * k - st.vel * damp) * dt;
        st.idx += st.vel * dt;
        if (Math.abs(st.idx - target) < 1e-4 && Math.abs(st.vel) < 1e-3) {
          st.idx = target;
          st.vel = 0;
        }
      }
      st.idx = clamp(st.idx, c.lo, c.hi);
      const di = clamp(Math.round(st.idx), c.lo, c.hi);
      if (di !== st.lastShown) {
        st.lastShown = di;
        setShown(di);
        L.onHoverChange?.(di);
      }

      const { w: W, h: H } = L.size;
      const f2 = clamp(fill, 0.3, 1);
      const cw2 = Math.max(
        0,
        Math.min(
          W * f2,
          Math.max(0, W - 4),
          H * Math.min(f2, FILL_TALL) * (CW / CH)
        )
      );
      if (cw2 < 10) return;
      const s2 = cw2 / CW;
      const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
      const pw = Math.round(cw2 * dpr),
        ph = Math.round(((cw2 * CH) / CW) * dpr);
      if (mainCv.width !== pw || mainCv.height !== ph) {
        mainCv.width = pw;
        mainCv.height = ph;
      }
      const fw = clamp(Math.round(cw2 / 2), 100, 340),
        fh = Math.max(8, Math.round((fw * CH) / CW));
      if (fieldCv.width !== fw || fieldCv.height !== fh) {
        fieldCv.width = fw;
        fieldCv.height = fh;
      }
      field.resize(fw, fh);
      field.palette(L.accentRgb, L.cardRgb, L.isLight);

      const glow = easeInOut(seg(rt, 0.08, 1.3));
      const draw = easeInOut(seg(rt, 0.16, 1.35));
      const [mxu, myu] = curveAt(c, st.idx);
      const ringIn = reduced ? 1 : backOut(seg(rt, 0.6, 1.15));
      const chipIn = reduced ? 1 : seg(rt, 0.95, 1.45);
      const guideIn = reduced ? 1 : easeOut(seg(rt, 0.9, 1.4));
      const textIn = seg(rt, 0.05, 0.6);
      const capIn = seg(rt, 0.55, 1.15);
      const figIn = seg(rt, 0.1, 1.35);
      const breath = reduced
        ? 0
        : 0.025 * Math.sin((time / BREATH_PERIOD) * Math.PI * 2) * glow;

      field.layout(mxu);
      field.paint(mxu, glow, breath, reduced ? 1 : st.frame);
      if (field.img) fctx.putImageData(field.img, 0, 0);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, pw, ph);
      ctx.setTransform(dpr * s2, 0, 0, dpr * s2, 0, 0);
      const total = c.total;
      const shownLen = total * draw;
      const pastLen = Math.min(shownLen, arcAt(c, st.idx));
      const tx2 = L.textRgb;

      if (shownLen > 0.5) {
        const pastClip = () => {
          ctx.beginPath();
          ctx.rect(-50, -50, mxu + 50, CH + 100);
          ctx.clip();
        };
        const futureClip = () => {
          ctx.beginPath();
          ctx.rect(mxu, -50, CW + 100, CH + 100);
          ctx.clip();
        };

        // Soft accent under-fill below curve up to marker
        if (glow > 0.001) {
          ctx.save();
          pastClip();
          tracePath(ctx, c);
          const last = c.pts[c.pts.length - 1];
          ctx.lineTo(last.x, CH + 40);
          ctx.lineTo(c.pts[0].x, CH + 40);
          ctx.closePath();
          ctx.fillStyle = css(L.accentRgb, (L.isLight ? 0.28 : 0.2) * glow * draw);
          ctx.fill();
          ctx.restore();
        }

        // Future line (quiet muted tint)
        ctx.save();
        futureClip();
        tracePath(ctx, c);
        ctx.lineWidth = LINE_W;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.setLineDash([shownLen, total + 10]);
        ctx.strokeStyle = css(tx2, L.isLight ? 0.13 : 0.1);
        ctx.stroke();
        ctx.restore();

        // Past active line
        if (pastLen > 0.5) {
          ctx.save();
          pastClip();
          tracePath(ctx, c);
          ctx.lineWidth = LINE_W;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.setLineDash([pastLen, total + 10]);
          ctx.shadowColor = css(L.lineRgb, L.isLight ? 0.18 : 0.7);
          ctx.shadowBlur = 7 * s2 * dpr;
          ctx.shadowOffsetY = 4 * s2 * dpr;
          ctx.strokeStyle = css(L.lineRgb, 1);
          ctx.stroke();
          ctx.shadowColor = "rgba(0, 0, 0, 0)";
          ctx.stroke();
          ctx.restore();
        }
      }

      // Dashed vertical guide line below marker
      if (guideIn > 0.001 && ringIn > 0.01) {
        const y0 = myu + RING_R + RING_W / 2 + 4;
        const y1 = y0 + (CH - y0) * guideIn;
        if (y1 > y0) {
          ctx.save();
          ctx.strokeStyle = css(tx2, L.isLight ? 0.22 : 0.28);
          ctx.lineWidth = 1.4;
          ctx.setLineDash([5, 3.2]);
          ctx.beginPath();
          ctx.moveTo(mxu, y0);
          ctx.lineTo(mxu, y1);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Marker ring + gentle pulse halo
      if (ringIn > 0.001) {
        const dc = L.deltaRgb;
        const sc = Math.max(0, ringIn);
        if (!reduced && rt >= T_END - 0.01) {
          const ph =
            (((time % HALO_PERIOD) + HALO_PERIOD) % HALO_PERIOD) / HALO_PERIOD;
          const a = ph < 0.62 ? Math.sin((ph / 0.62) * Math.PI) : 0;
          if (a > 0.001) {
            const rr = RING_R + 3 + easeOut(ph / 0.62) * 11;
            ctx.beginPath();
            ctx.arc(mxu, myu, rr, 0, Math.PI * 2);
            ctx.fillStyle = css(dc, (L.isLight ? 0.42 : 0.24) * a);
            ctx.fill();
          }
        }
        ctx.save();
        ctx.translate(mxu, myu);
        ctx.scale(sc, sc);
        ctx.beginPath();
        ctx.arc(0, 0, RING_R, 0, Math.PI * 2);
        ctx.fillStyle = css(L.cardRgb, 1);
        ctx.fill();
        ctx.lineWidth = RING_W;
        ctx.strokeStyle = css(L.isLight ? L.lineRgb : dc, 1);
        ctx.stroke();
        ctx.restore();
      }

      // Chip placement
      {
        const chipW = chipEl.offsetWidth,
          chipH = chipEl.offsetHeight;
        const cx = clamp(mxu * s2 - chipW / 2, 8, cw2 - chipW - 8);
        let cy = (myu - CHIP_GAP) * s2 - chipH;
        const below = cy < 6;
        if (below) cy = (myu + CHIP_GAP) * s2;
        const pop = reduced ? 1 : backOut(chipIn);
        chipEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(${(0.72 + 0.28 * pop).toFixed(4)})`;
        chipEl.style.transformOrigin = `${(mxu * s2 - cx).toFixed(1)}px ${below ? 0 : chipH}px`;
        chipEl.style.opacity = String(clamp01(chipIn * 1.8));
      }

      // Text & Odometer updates
      const lab = labelRef.current,
        cap = capRef.current;
      if (lab) {
        lab.style.opacity = String(easeOut(textIn));
        lab.style.transform = `translate3d(0, ${((1 - easeOut(textIn)) * 6 * s2).toFixed(2)}px, 0)`;
      }
      if (cap) {
        cap.style.opacity = String(easeOut(capIn));
        cap.style.transform = `translate3d(0, ${((1 - easeOut(capIn)) * 6 * s2).toFixed(2)}px, 0)`;
      }
      const effFig = figSizeFor(L.figure) * s2;
      const figFont = `500 ${effFig.toFixed(3)}px ${L.font}`;
      fig.setFont(figFont, effFig, FIG_TRACK * effFig);
      fig.set(L.figure, reduced);
      fig.step(dt, reduced ? 1 : figIn, reduced);
      const chipPx2 = Math.max(11, CHIP_SIZE * s2);
      chipRoll.setFont(`600 ${chipPx2.toFixed(3)}px ${L.font}`, chipPx2, 0);
      chipRoll.set(L.deltaText, reduced);
      chipRoll.step(dt, 1, reduced);

      if (st.visible && !document.hidden) st.raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!st.raf && st.visible && !document.hidden) {
        st.last = -1;
        st.raf = requestAnimationFrame(frame);
      }
    };
    kickRef.current = kick;
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((es) => {
        st.visible = es.some((e) => e.isIntersecting);
        if (st.visible) kick();
      });
      io.observe(root);
    }
    const onVis = () => {
      if (!document.hidden) kick();
    };
    document.addEventListener("visibilitychange", onVis);
    kick();
    return () => {
      if (st.raf) cancelAnimationFrame(st.raf);
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      kickRef.current = () => {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    kickRef.current();
  });

  const select = React.useCallback(
    (i: number) => {
      const c = live.current.curve;
      const j = clamp(Math.round(i), c.lo, c.hi);
      if (index === undefined) setSelfIndex(j);
      onIndexChange?.(j);
    },
    [index, onIndexChange]
  );

  const tx = textRgb;
  const labelTop = LABEL_BASE * s - BASE * labelPx;
  const figTop = FIG_BASE * s - BASE * figPx;
  const capTop = CAP_BASE * s - capLh / 2 - 0.3555 * capPx;

  return (
    <div
      ref={rootRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
        background,
        fontFamily: font,
        ...style,
      }}
    >
      <div
        onClick={() => interactive && select(selected)}
        style={{
          position: "absolute",
          left,
          top,
          width: cw,
          height: ch,
          borderRadius: RADIUS * s,
          overflow: "hidden",
          background: cardColor,
          boxShadow: isLight
            ? `0 0 0 1px rgba(15, 20, 18, 0.08), 0 ${24 * s}px ${56 * s}px -${18 * s}px rgba(15, 20, 18, 0.14)`
            : `0 0 0 1px rgba(0, 0, 0, 0.65), 0 ${18 * s}px ${48 * s}px rgba(0, 0, 0, 0.35)`,
          isolation: "isolate",
          visibility: cw > 0 ? "visible" : "hidden",
        }}
      >
        <canvas
          ref={fieldRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />
        <canvas
          ref={mainRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />

        <div
          ref={labelRef}
          style={{
            position: "absolute",
            left: PAD_X * s,
            top: labelTop,
            fontSize: labelPx,
            lineHeight: "1em",
            fontWeight: 500,
            letterSpacing: "-0.012em",
            color: css(tx, isLight ? 0.62 : 0.72),
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {label}
        </div>

        {prefixLabel && (
          <div
            style={{
              position: "absolute",
              left: PAD_X * s,
              top: figTop - prefixPx * 1.45,
              fontSize: prefixPx,
              lineHeight: "1em",
              fontWeight: 500,
              letterSpacing: "0.01em",
              color: css(tx, isLight ? 0.58 : 0.65),
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            {prefixLabel}
          </div>
        )}

        <div
          aria-hidden
          style={{
            position: "absolute",
            left: PAD_X * s - 0.025 * figPx,
            top: figTop,
            fontSize: figPx,
            lineHeight: "1em",
            fontWeight: 500,
            color: css(tx, 1),
            whiteSpace: "nowrap",
            pointerEvents: "none",
            display: "flex",
            fontFeatureSettings: '"kern" 0',
          }}
        >
          <div
            ref={figRef}
            style={{ position: "relative", display: "flex", height: "1em" }}
          />
        </div>

        <div
          ref={capRef}
          style={{
            position: "absolute",
            left: PAD_X * s,
            top: capTop,
            width: Math.max(175 * s, Math.min(capPx * 17, (240 - PAD_X) * s)),
            fontSize: capPx,
            lineHeight: `${capLh}px`,
            letterSpacing: "-0.015em",
            color: css(tx, isLight ? 0.62 : 0.6),
            pointerEvents: "none",
          }}
        >
          <span style={{ color: css(tx, 1), fontWeight: 600 }}>
            {deltaText}
            {word ? ` ${word}` : ""}
          </span>{" "}
          {deltaLabel}
        </div>

        {/* Crisp Pill Chip on Light Card (follows upColor/downColor) */}
        <div
          ref={chipRef}
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: Math.max(CHIP_H * s, chipPx * 1.95),
            padding: `0 ${Math.max(7 * s, chipPx * 0.65)}px`,
            display: "flex",
            alignItems: "center",
            borderRadius: 999,
            background: isLight ? css(deltaRgb, 1) : css(deltaRgb, 0.2),
            boxShadow: isLight
              ? "inset 0 1px 0 rgba(255,255,255,0.65), 0 4px 12px -4px rgba(15,20,18,0.16)"
              : `inset 0 0 0 1px ${css(deltaRgb, 0.35)}`,
            color: isLight ? css(tx, 1) : css(deltaRgb, 1),
            fontSize: chipPx,
            fontWeight: 600,
            pointerEvents: "none",
            opacity: 0,
            willChange: "transform",
          }}
        >
          <span
            ref={chipTextRef}
            style={{
              position: "relative",
              display: "flex",
              height: "1em",
              lineHeight: "1em",
            }}
          />
        </div>

        <span
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
            whiteSpace: "nowrap",
          }}
        >
          {figure}
        </span>

        {children}
      </div>
    </div>
  );
}

export default MarketCard;
