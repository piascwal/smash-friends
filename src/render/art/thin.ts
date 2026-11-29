/* Plateformes fines en haute définition : planche sur consoles, branche feuillue, auvent rayé, nuage,
   poutrelle, champignon (trampoline). */
import { rounded, shade, vgrad, type PaintContext } from './paint';

export function plank(c: PaintContext): void {
  const { g, w, h, t } = c;
  for (const x of [14, w - 30]) {
    g.fillStyle = shade(t.shade, 1.4);
    g.beginPath();
    g.moveTo(x, h);
    g.lineTo(x + 16, h);
    g.lineTo(x + 8, h + 26);
    g.fill();
  }
  rounded(g, 0, 0, w, h, 5);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.side, 1.3)],
    [1, shade(t.side, 0.65)],
  ]);
  g.fill();
  g.strokeStyle = shade(t.shade, 1.2, 0.4);
  g.beginPath();
  g.moveTo(4, h * 0.5);
  g.lineTo(w - 4, h * 0.5);
  g.stroke();
}

export function branch(c: PaintContext): void {
  const { g, w, h, rnd } = c;
  g.strokeStyle = vgrad(g, 0, h + 6, [
    [0, '#9a6a3a'],
    [1, '#4a2e16'],
  ]);
  g.lineWidth = h + 4;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(0, h / 2);
  g.quadraticCurveTo(w / 2, h / 2 + 6, w, h / 2);
  g.stroke();
  for (let i = 0; i < w / 9; i++) {
    const x = rnd() * w;
    const y = (rnd() > 0.35 ? -6 : h + 4) + (rnd() - 0.5) * 10;
    g.fillStyle = ['#2e7a26', '#3e9a30', '#5ab83a', '#7cd05a'][Math.floor(rnd() * 4)]!;
    g.beginPath();
    g.ellipse(x, y, 9, 5, rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
}

export function awning(c: PaintContext): void {
  const { g, w, h, t } = c;
  const stripe = 26;
  for (let x = 0; x < w; x += stripe) {
    g.fillStyle = vgrad(g, 0, h + 12, [
      [0, (x / stripe) % 2 ? t.top : '#f6f2ea'],
      [1, shade((x / stripe) % 2 ? t.top : '#f6f2ea', 0.7)],
    ]);
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + stripe, 0);
    g.lineTo(x + stripe, h + 6);
    g.arc(x + stripe / 2, h + 6, stripe / 2, 0, Math.PI);
    g.closePath();
    g.fill();
  }
  g.fillStyle = 'rgba(0,0,0,0.25)';
  g.fillRect(0, 0, w, 3);
}

export function cloud(c: PaintContext): void {
  const { g, w, h, rnd } = c;
  for (let x = 10; x < w - 5; x += 22) {
    const r = 16 + rnd() * 12;
    const y = h - r * 0.3;
    const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.2, x, y, r);
    gr.addColorStop(0, '#ffffff');
    gr.addColorStop(1, '#c8d8ee');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
}

export function girder(c: PaintContext): void {
  const { g, w, h, t } = c;
  rounded(g, 0, 0, w, h, 3);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.side, 1.3)],
    [1, shade(t.side, 0.6)],
  ]);
  g.fill();
  g.fillStyle = 'rgba(0,0,0,0.45)';
  for (let x = 18; x < w - 10; x += 34) {
    g.beginPath();
    g.ellipse(x, h / 2 + 1, 7, h * 0.22, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = t.glow;
  g.fillRect(0, 0, w, 2);
}

/** Champignon géant : chapeau rouge à pois sur un pied (on y rebondit). */
export function mushroom(c: PaintContext): void {
  const { g, w, h } = c;
  g.fillStyle = vgrad(g, h, h + 70, [
    [0, '#f4ead8'],
    [1, '#b8a888'],
  ]);
  rounded(g, w / 2 - w * 0.14, h - 4, w * 0.28, 74, 10);
  g.fill();
  g.beginPath();
  g.moveTo(-6, h + 6);
  g.bezierCurveTo(-6, -30, w + 6, -30, w + 6, h + 6);
  g.closePath();
  g.fillStyle = vgrad(g, -24, h + 6, [
    [0, '#ff6a5a'],
    [1, '#a8141a'],
  ]);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.92)';
  for (const [x, y, r] of [
    [0.2, 0.1, 7],
    [0.5, -0.6, 9],
    [0.78, 0.15, 6],
    [0.38, 0.55, 5],
  ] as const) {
    g.beginPath();
    g.arc(w * x, h * y, r, 0, Math.PI * 2);
    g.fill();
  }
}
