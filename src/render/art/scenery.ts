/* Décors sans collision en haute définition : arbre, palmier, pilotis, tour, ruines, cheminée,
   barrière, lampadaire, drapeau, réacteur, lianes. Préparés une fois, comme les plateformes. */
import type { SceneryDef, Theme } from '../../sim/stage/types';
import { RES, hgrad, rounded, seeded, shade, vgrad } from './paint';

type Painter = (g: CanvasRenderingContext2D, w: number, h: number, t: Theme, rnd: () => number) => void;

const LEAF = ['#1f5a1a', '#2e7a26', '#3e9a30', '#5ab83a'];

function canopy(
  g: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rnd: () => number,
): void {
  const blobs = Array.from({ length: 26 }, () => ({
    x: cx + (rnd() - 0.5) * rx * 1.6,
    y: cy + (rnd() - 0.5) * ry * 1.4,
    r: rx * (0.25 + rnd() * 0.2),
  }));
  for (const [i, color] of LEAF.entries())
    for (const b of blobs) {
      const k = 1 - i * 0.18;
      const gr = g.createRadialGradient(b.x - b.r * 0.4, b.y - b.r * 0.5, b.r * 0.1, b.x, b.y, b.r * k);
      gr.addColorStop(0, shade(color, 1.3));
      gr.addColorStop(1, color);
      g.fillStyle = gr;
      g.beginPath();
      g.arc(b.x - i * 2, b.y - i * 3, b.r * k, 0, Math.PI * 2);
      g.fill();
    }
}

const tree: Painter = (g, w, h, _t, rnd) => {
  const tw = w * 0.16;
  g.fillStyle = hgrad(g, w / 2 - tw, w / 2 + tw, [
    [0, '#4a2e16'],
    [0.4, '#8a5a32'],
    [1, '#3a2210'],
  ]);
  g.beginPath();
  g.moveTo(w / 2 - tw * 1.6, h);
  g.quadraticCurveTo(w / 2 - tw * 0.6, h * 0.8, w / 2 - tw * 0.5, h * 0.35);
  g.lineTo(w / 2 + tw * 0.5, h * 0.35);
  g.quadraticCurveTo(w / 2 + tw * 0.6, h * 0.8, w / 2 + tw * 1.6, h);
  g.fill();
  canopy(g, w / 2, h * 0.28, w * 0.45, h * 0.24, rnd);
};

const palm: Painter = (g, w, h, _t, rnd) => {
  g.lineCap = 'round';
  let x = w * 0.35;
  for (let y = h; y > h * 0.2; y -= 12) {
    x += 2.2;
    g.strokeStyle = (h - y) % 24 < 12 ? '#9a7a46' : '#7a5a2e';
    g.lineWidth = 12 - ((h - y) / h) * 4;
    g.beginPath();
    g.moveTo(x - 2.2, y);
    g.lineTo(x, y - 12);
    g.stroke();
  }
  const top = { x, y: h * 0.2 };
  for (let a = 0; a < 8; a++) {
    const ang = Math.PI * (0.9 + a * 0.17) + (rnd() - 0.5) * 0.2;
    const len = w * (0.38 + rnd() * 0.1);
    g.strokeStyle = LEAF[1 + (a % 3)]!;
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(top.x, top.y);
    g.quadraticCurveTo(
      top.x + Math.cos(ang) * len * 0.6,
      top.y + Math.sin(ang) * len * 0.4 - 20,
      top.x + Math.cos(ang) * len,
      top.y + Math.sin(ang) * len * 0.5 + 25,
    );
    g.stroke();
  }
  g.fillStyle = '#5a3a1e';
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.arc(top.x - 6 + i * 6, top.y + 8, 5, 0, Math.PI * 2);
    g.fill();
  }
};

const posts: Painter = (g, w, h, t) => {
  for (let x = 10; x < w - 10; x += 70) {
    g.fillStyle = hgrad(g, x, x + 16, [
      [0, shade(t.side, 0.6)],
      [0.4, shade(t.side, 1.1)],
      [1, shade(t.side, 0.5)],
    ]);
    rounded(g, x, 0, 16, h, 6);
    g.fill();
  }
  g.strokeStyle = shade(t.side, 0.55);
  g.lineWidth = 6;
  for (let x = 18; x < w - 80; x += 70) {
    g.beginPath();
    g.moveTo(x, 20);
    g.lineTo(x + 70, h * 0.5);
    g.stroke();
  }
};

const tower: Painter = (g, w, h, t) => {
  const roof = h * 0.4;
  g.fillStyle = hgrad(g, 0, w, [
    [0, '#8a8478'],
    [0.35, '#d8d0c0'],
    [1, '#6a645a'],
  ]);
  g.fillRect(w * 0.08, roof - 4, w * 0.84, h - roof + 4);
  g.strokeStyle = 'rgba(0,0,0,0.18)';
  for (let y = roof + 14; y < h; y += 18) {
    g.beginPath();
    g.moveTo(w * 0.08, y);
    g.lineTo(w * 0.92, y);
    g.stroke();
  }
  rounded(g, w / 2 - 7, roof + 30, 14, 34, 7);
  g.fillStyle = '#1a1622';
  g.fill();
  g.beginPath();
  g.moveTo(0, roof);
  g.lineTo(w / 2, 0);
  g.lineTo(w, roof);
  g.closePath();
  g.fillStyle = hgrad(g, 0, w, [
    [0, shade(t.top, 0.7)],
    [0.4, shade(t.top, 1.15)],
    [1, shade(t.top, 0.55)],
  ]);
  g.fill();
};

const ruins: Painter = (g, w, h, _t, rnd) => {
  for (const [x0, k] of [
    [0.08, 0.75],
    [0.42, 1],
    [0.76, 0.5],
  ] as const) {
    const x = w * x0;
    const cw = w * 0.14;
    const top = h * (1 - k);
    g.fillStyle = hgrad(g, x, x + cw, [
      [0, '#9a9284'],
      [0.4, '#e8e0d0'],
      [1, '#8a8274'],
    ]);
    g.beginPath();
    g.moveTo(x, h);
    g.lineTo(x, top + 8);
    for (let i = 0; i <= 4; i++) g.lineTo(x + (cw * i) / 4, top + rnd() * 14);
    g.lineTo(x + cw, h);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.15)';
    for (let f = 1; f < 4; f++) {
      g.beginPath();
      g.moveTo(x + (cw * f) / 4, top + 16);
      g.lineTo(x + (cw * f) / 4, h);
      g.stroke();
    }
  }
};

const chimney: Painter = (g, w, h) => {
  g.fillStyle = hgrad(g, 0, w, [
    [0, '#7a2e1e'],
    [0.4, '#b8503a'],
    [1, '#5a1e12'],
  ]);
  g.fillRect(0, 6, w, h);
  g.fillStyle = '#4a4a4a';
  rounded(g, -4, 0, w + 8, 10, 3);
  g.fill();
};

const fence: Painter = (g, w, h) => {
  g.fillStyle = '#d8d0c0';
  g.fillRect(0, h * 0.25, w, 6);
  g.fillRect(0, h * 0.7, w, 6);
  for (let x = 2; x < w; x += 22) {
    g.fillStyle = hgrad(g, x, x + 10, [
      [0, '#ffffff'],
      [1, '#c8c0b0'],
    ]);
    g.beginPath();
    g.moveTo(x, h);
    g.lineTo(x, 5);
    g.lineTo(x + 5, 0);
    g.lineTo(x + 10, 5);
    g.lineTo(x + 10, h);
    g.fill();
  }
};

const lamp: Painter = (g, w, h) => {
  g.fillStyle = '#2a2a30';
  g.fillRect(w / 2 - 2, 20, 4, h - 20);
  rounded(g, w / 2 - 8, h - 10, 16, 10, 3);
  g.fill();
  const gr = g.createRadialGradient(w / 2, 14, 2, w / 2, 14, 26);
  gr.addColorStop(0, 'rgba(255,240,170,0.9)');
  gr.addColorStop(1, 'rgba(255,240,170,0)');
  g.fillStyle = gr;
  g.fillRect(w / 2 - 26, -12, 52, 52);
  rounded(g, w / 2 - 8, 4, 16, 20, 4);
  g.fillStyle = '#ffe9a0';
  g.fill();
};

const flag: Painter = (g, w, h, t) => {
  g.fillStyle = '#d8d8d8';
  g.fillRect(0, 0, 4, h);
  g.fillStyle = vgrad(g, 6, 50, [
    [0, shade(t.glow, 1.2)],
    [1, shade(t.glow, 0.75)],
  ]);
  g.beginPath();
  g.moveTo(4, 6);
  g.bezierCurveTo(w * 0.4, -4, w * 0.6, 20, w, 12);
  g.bezierCurveTo(w * 0.6, 34, w * 0.4, 26, 4, 46);
  g.fill();
};

const engine: Painter = (g, w, h) => {
  rounded(g, 0, 0, w, h, h / 2);
  g.fillStyle = vgrad(g, 0, h, [
    [0, '#ffffff'],
    [0.4, '#a8adb8'],
    [1, '#4a4e58'],
  ]);
  g.fill();
  g.fillStyle = '#16161c';
  g.beginPath();
  g.ellipse(6, h / 2, 6, h * 0.42, 0, 0, Math.PI * 2);
  g.fill();
  const gr = g.createRadialGradient(w, h / 2, 2, w, h / 2, h);
  gr.addColorStop(0, 'rgba(255,200,80,0.95)');
  gr.addColorStop(1, 'rgba(255,90,20,0)');
  g.fillStyle = gr;
  g.fillRect(w - h * 0.2, -h * 0.3, h * 1.4, h * 1.6);
};

const vines: Painter = (g, w, h, _t, rnd) => {
  g.lineCap = 'round';
  for (let x = 6; x < w; x += 14 + rnd() * 10) {
    const len = h * (0.35 + rnd() * 0.65);
    g.strokeStyle = '#2e6a22';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(x, 0);
    g.bezierCurveTo(x + 8, len * 0.3, x - 8, len * 0.6, x + 4, len);
    g.stroke();
    for (let y = 10; y < len; y += 14) {
      g.fillStyle = LEAF[1 + Math.floor(rnd() * 3)]!;
      g.beginPath();
      g.ellipse(x + (rnd() - 0.5) * 10, y, 6, 3.5, rnd() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
};

const PAINTERS: Record<SceneryDef['kind'], Painter> = {
  tree,
  palm,
  posts,
  tower,
  ruins,
  chimney,
  fence,
  lamp,
  flag,
  engine,
  vines,
};

/** Marge autour des décors (feuillages, lueurs qui débordent). */
const PAD = 40;
const cache = new WeakMap<SceneryDef, HTMLCanvasElement>();

function prepare(s: SceneryDef, t: Theme): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.ceil((s.w + PAD * 2) * RES);
  c.height = Math.ceil((s.h + PAD * 2) * RES);
  const g = c.getContext('2d')!;
  g.scale(RES, RES);
  g.translate(PAD, PAD);
  PAINTERS[s.kind](g, s.w, s.h, t, seeded(s.x * 7 + s.y * 13 + s.w));
  return c;
}

export function drawScenery(
  ctx: CanvasRenderingContext2D,
  list: readonly SceneryDef[],
  t: Theme,
  front: boolean,
): void {
  for (const s of list) {
    if (!!s.front !== front) continue;
    let c = cache.get(s);
    if (!c) cache.set(s, (c = prepare(s, t)));
    ctx.drawImage(c, s.x - PAD, s.y - PAD, s.w + PAD * 2, s.h + PAD * 2);
  }
}
