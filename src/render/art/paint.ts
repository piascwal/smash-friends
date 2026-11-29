/* Boîte à outils du dessin des stages en haute définition : hasard déterministe (le même dessin à
   chaque partie), teintes, dégradés, formes arrondies, textures de bruit. */
import type { Theme } from '../../sim/stage/types';

/** Résolution des dessins préparés (pixels de toile par unité du monde). */
export const RES = 1.5;

/** Hasard reproductible, à partir d'une graine (position de la plateforme). */
export function seeded(seed: number): () => number {
  let s = Math.floor(Math.abs(seed)) * 2654435761 + 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

/** Assombrit (k < 1) ou éclaircit (k > 1) une couleur. */
export function shade(hex: string, k: number, alpha = 1): string {
  const [r, g, b] = rgb(hex).map((v) =>
    Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k))),
  );
  return alpha < 1 ? `rgba(${r},${g},${b},${alpha})` : `rgb(${r},${g},${b})`;
}

export function vgrad(
  g: CanvasRenderingContext2D,
  y0: number,
  y1: number,
  stops: [number, string][],
): CanvasGradient {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  return gr;
}

export function hgrad(
  g: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  stops: [number, string][],
): CanvasGradient {
  const gr = g.createLinearGradient(x0, 0, x1, 0);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  return gr;
}

/** Contour d'île flottante : dessus légèrement bombé, dessous en pointe irrégulière. */
export function islandPath(
  g: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  depth = 1,
): void {
  g.beginPath();
  g.moveTo(0, 6);
  g.quadraticCurveTo(0, 0, 8, 0);
  g.lineTo(w - 8, 0);
  g.quadraticCurveTo(w, 0, w, 6);
  const n = Math.max(4, Math.round(w / 40));
  const bottom = h * depth;
  for (let i = 0; i <= n; i++) {
    const t = 1 - i / n;
    const x = t * w;
    const sag = Math.sin(t * Math.PI) ** 0.7;
    const y = h * 0.35 + (bottom - h * 0.35) * sag * (0.75 + rnd() * 0.35);
    g.lineTo(x + (rnd() - 0.5) * 10, y);
  }
  g.closePath();
}

/** Rectangle à coins arrondis. */
export function rounded(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
}

/** Petites taches de texture (grain, mousse, sable) à l'intérieur du chemin courant. */
export function speckle(
  g: CanvasRenderingContext2D,
  w: number,
  h: number,
  rnd: () => number,
  colors: string[],
  n: number,
  size = 3,
): void {
  g.save();
  g.clip();
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(rnd() * colors.length)]!;
    const s = size * (0.5 + rnd());
    g.beginPath();
    g.ellipse(rnd() * w, rnd() * h, s, s * (0.5 + rnd() * 0.5), rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

/** Ombre douce sous le dessus d'une plateforme (relief). */
export function innerShadow(
  g: CanvasRenderingContext2D,
  w: number,
  y: number,
  depth: number,
  color = 'rgba(0,0,0,0.35)',
): void {
  g.fillStyle = vgrad(g, y, y + depth, [
    [0, color],
    [1, 'rgba(0,0,0,0)'],
  ]);
  g.fillRect(0, y, w, depth);
}

export interface PaintContext {
  g: CanvasRenderingContext2D;
  /** Taille de la plateforme en unités du monde. */
  w: number;
  h: number;
  t: Theme;
  rnd: () => number;
  island: boolean;
}
