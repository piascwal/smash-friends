/* Bois et béton en haute définition : tronc couché, souche debout, béton de skatepark. */
import { hgrad, rounded, shade, speckle, vgrad, type PaintContext } from './paint';

/** Souche debout : écorce verticale, cernes vus du dessus. */
function stump(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  rounded(g, 0, 0, w, h, 14);
  g.fillStyle = hgrad(g, 0, w, [
    [0, shade(t.side, 0.5)],
    [0.35, shade(t.side, 1.15)],
    [1, shade(t.side, 0.4)],
  ]);
  g.fill();
  g.strokeStyle = shade(t.shade, 1.2, 0.5);
  g.lineWidth = 2;
  for (let x = 10; x < w; x += 12) {
    g.beginPath();
    for (let y = 16; y <= h; y += 30) g.lineTo(x + (rnd() - 0.5) * 6, y);
    g.stroke();
  }
  g.fillStyle = '#e0b070';
  g.beginPath();
  g.ellipse(w / 2, 6, w / 2, 12, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#a06a3a';
  for (let r = 0.2; r < 1; r += 0.2) {
    g.beginPath();
    g.ellipse(w / 2, 6, (w / 2) * r, 12 * r, 0, 0, Math.PI * 2);
    g.stroke();
  }
}

/** Tronc couché : cylindre d'écorce, cernes aux deux bouts, mousse dessus. */
export function log(c: PaintContext): void {
  if (c.h > c.w * 1.2) return stump(c);
  const { g, w, h, t, rnd } = c;
  rounded(g, 0, 0, w, h, h / 2);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.side, 1.2)],
    [0.45, t.side],
    [1, shade(t.side, 0.45)],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = shade(t.shade, 1.2, 0.5);
  g.lineWidth = 2;
  for (let y = 8; y < h; y += 9) {
    g.beginPath();
    for (let x = 0; x <= w; x += 30) g.lineTo(x + rnd() * 10, y + (rnd() - 0.5) * 4);
    g.stroke();
  }
  g.restore();
  for (const x of [h * 0.25, w - h * 0.25]) {
    g.fillStyle = shade('#e0b070', 1);
    g.beginPath();
    g.ellipse(x, h / 2, h * 0.22, h * 0.45, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = shade('#a06a3a', 1);
    for (let r = 0.1; r < 0.45; r += 0.1) {
      g.beginPath();
      g.ellipse(x, h / 2, h * r * 0.5, h * r, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  speckle(g, w, 8, rnd, ['#6fae3a', '#4e8a2a'], w / 10, 5);
}

/** Béton de skatepark : dalles, rebord métallique arrondi, tags colorés. */
export function concrete(c: PaintContext): void {
  const { g, w, h, rnd } = c;
  rounded(g, 0, 0, w, h, 6);
  g.fillStyle = vgrad(g, 0, h, [
    [0, '#c8c8c4'],
    [1, '#6a6a68'],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = 'rgba(0,0,0,0.25)';
  g.lineWidth = 2;
  for (let x = 80; x < w; x += 80) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  for (let i = 0; i < w / 160; i++) {
    g.fillStyle = ['rgba(255,60,120,0.55)', 'rgba(60,180,255,0.55)', 'rgba(255,210,60,0.55)'][i % 3]!;
    g.beginPath();
    g.ellipse(rnd() * w, h * (0.35 + rnd() * 0.4), 20 + rnd() * 30, 8 + rnd() * 10, rnd(), 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
  g.fillStyle = vgrad(g, -3, 6, [
    [0, '#ffffff'],
    [1, '#7a7f88'],
  ]);
  rounded(g, -2, -3, w + 4, 8, 4);
  g.fill();
}
