/* Plateformes construites en haute définition : maison (toit de tuiles, façade, fenêtres à volets),
   château (pierres taillées, créneaux), bois (planches veinées), métal brossé, carlingue d'avion,
   néon, enceinte de concert. */
import { hgrad, innerShadow, rounded, shade, speckle, vgrad, type PaintContext } from './paint';

function window(g: CanvasRenderingContext2D, x: number, y: number, s: number, lit: boolean, t: string): void {
  g.fillStyle = shade(t, 0.8);
  g.fillRect(x - s * 0.55, y, s * 0.4, s * 1.2);
  g.fillRect(x + s * 1.15, y, s * 0.4, s * 1.2);
  rounded(g, x - 3, y - 3, s + 6, s * 1.2 + 6, 3);
  g.fillStyle = '#f4ecdc';
  g.fill();
  g.fillStyle = lit
    ? vgrad(g, y, y + s, [
        [0, '#fff2b0'],
        [1, '#ffcf6a'],
      ])
    : vgrad(g, y, y + s, [
        [0, '#9ac4e8'],
        [1, '#3a5a8a'],
      ]);
  g.fillRect(x, y, s, s * 1.2);
  g.fillStyle = '#f4ecdc';
  g.fillRect(x + s / 2 - 1.5, y, 3, s * 1.2);
  g.fillRect(x, y + s * 0.55, s, 3);
  g.fillStyle = 'rgba(0,0,0,0.25)';
  g.fillRect(x - 5, y + s * 1.2 + 3, s + 10, 5);
}

export function house(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  const roof = Math.min(70, Math.max(34, h * 0.28));
  g.fillStyle = vgrad(g, roof, h, [
    [0, shade(t.side, 1.05)],
    [1, shade(t.side, 0.82)],
  ]);
  g.fillRect(0, roof, w, h - roof);
  rounded(g, 0, roof, w, h - roof, 0);
  speckle(g, w, h, rnd, ['rgba(0,0,0,0.05)', 'rgba(255,255,255,0.08)'], w / 3, 4);
  innerShadow(g, w, roof, 26, 'rgba(0,0,0,0.4)');
  const s = 30;
  for (let y = roof + 30; y < h - 90; y += 78)
    for (let x = 30; x < w - 50; x += 72) window(g, x, y, s, rnd() > 0.5, t.top);
  const dx = w / 2 - 22;
  g.fillStyle = shade(t.shade, 1.5);
  g.beginPath();
  g.moveTo(dx, h);
  g.lineTo(dx, h - 64);
  g.arc(dx + 22, h - 64, 22, Math.PI, 0);
  g.lineTo(dx + 44, h);
  g.fill();
  g.fillStyle = '#ffd23f';
  g.beginPath();
  g.arc(dx + 34, h - 36, 3, 0, Math.PI * 2);
  g.fill();
  // toit : rangées de tuiles arrondies, avant-toit qui déborde
  const over = 22;
  g.beginPath();
  g.moveTo(-over, roof);
  g.lineTo(8, 0);
  g.lineTo(w - 8, 0);
  g.lineTo(w + over, roof);
  g.closePath();
  g.fillStyle = vgrad(g, 0, roof, [
    [0, shade(t.top, 1.15)],
    [1, shade(t.top, 0.75)],
  ]);
  g.fill();
  g.save();
  g.clip();
  for (let y = 8; y < roof + 10; y += 11) {
    for (let x = -over - (y % 22 ? 10 : 0); x < w + over; x += 20) {
      g.strokeStyle = shade(t.top, 0.55, 0.7);
      g.lineWidth = 2;
      g.beginPath();
      g.arc(x + 10, y, 10, 0, Math.PI);
      g.stroke();
    }
  }
  g.restore();
  g.fillStyle = shade(t.top, 1.3);
  rounded(g, 4, -3, w - 8, 7, 3);
  g.fill();
}

export function castle(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  g.fillStyle = shade(t.shade, 1.4);
  g.fillRect(0, 0, w, h);
  for (let y = 0, row = 0; y < h; y += 24, row++)
    for (let x = row % 2 ? -22 : 0; x < w; x += 44) {
      rounded(g, x + 2, y + 2, 40, 20, 4);
      g.fillStyle = vgrad(g, y, y + 22, [
        [0, shade(t.side, 1.1 + rnd() * 0.15)],
        [1, shade(t.side, 0.75 + rnd() * 0.1)],
      ]);
      g.fill();
    }
  for (const x of [0, w - 50]) {
    rounded(g, x, -18, 50, 22, 3);
    g.fillStyle = shade(t.side, 1.05);
    g.fill();
  }
  for (let x = 60; h > 80 && x < w - 60; x += 110) {
    rounded(g, x, 30, 10, Math.min(46, h - 50), 5);
    g.fillStyle = '#1a1622';
    g.fill();
  }
  speckle(g, w, 30, rnd, ['rgba(90,140,60,0.5)'], w / 25, 6);
  g.fillStyle = shade(t.top, 1.2);
  g.fillRect(0, 0, w, 4);
}

export function wood(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  for (let y = 0; y < h; y += 16) {
    rounded(g, 0, y, w, 15, 4);
    g.fillStyle = vgrad(g, y, y + 15, [
      [0, shade(t.side, 1.15)],
      [1, shade(t.side, 0.75)],
    ]);
    g.fill();
    g.strokeStyle = shade(t.shade, 1.2, 0.35);
    g.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) {
      const yy = y + 4 + k * 4;
      g.beginPath();
      for (let x = 0; x <= w; x += 12) g.lineTo(x, yy + Math.sin(x * 0.04 + y + k) * 1.5);
      g.stroke();
    }
    for (let x = 40 + rnd() * 30; x < w; x += 90 + rnd() * 40) {
      g.fillStyle = '#3a2a1a';
      g.beginPath();
      g.arc(x, y + 7, 2, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = shade(t.top, 1.2);
  rounded(g, 0, -2, w, 5, 2);
  g.fill();
}

export function metal(c: PaintContext): void {
  const { g, w, h, t } = c;
  rounded(g, 0, 0, w, h, 6);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.side, 1.2)],
    [0.5, t.side],
    [1, shade(t.side, 0.55)],
  ]);
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.3)';
  g.lineWidth = 2;
  for (let x = 70; x < w; x += 70) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  for (let x = 12; x < w; x += 35)
    for (const y of [10, h - 10]) {
      g.fillStyle = vgrad(g, y - 3, y + 3, [
        [0, '#ffffff'],
        [1, '#6a6f78'],
      ]);
      g.beginPath();
      g.arc(x, y, 3, 0, Math.PI * 2);
      g.fill();
    }
  g.fillStyle = shade(t.top, 1.25);
  rounded(g, 0, -2, w, 6, 3);
  g.fill();
}

export function hull(c: PaintContext): void {
  const { g, w, h, t } = c;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(w - 20, 0);
  g.quadraticCurveTo(w + 30, h * 0.2, w + 40, h * 0.55);
  g.quadraticCurveTo(w + 20, h, w - 40, h);
  g.lineTo(-10, h);
  g.bezierCurveTo(-60, h, -70, h * 0.4, -55, h * 0.2);
  g.quadraticCurveTo(-40, 0, 0, 0);
  g.fillStyle = vgrad(g, 0, h, [
    [0, '#ffffff'],
    [0.35, shade(t.side, 1.05)],
    [1, shade(t.side, 0.5)],
  ]);
  g.fill();
  g.fillStyle = t.glow;
  g.fillRect(-40, h * 0.58, w + 70, 7);
  for (let x = 20; x < w - 20; x += 34) {
    rounded(g, x, h * 0.28, 16, 18, 8);
    g.fillStyle = vgrad(g, h * 0.28, h * 0.28 + 18, [
      [0, '#cfe6ff'],
      [1, '#2a4a7a'],
    ]);
    g.fill();
  }
  rounded(g, -48, h * 0.18, 30, 20, 8);
  g.fillStyle = '#2a4a7a';
  g.fill();
}

export function neon(c: PaintContext): void {
  const { g, w, h, t } = c;
  rounded(g, 0, 0, w, h, 8);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.side, 0.9)],
    [1, shade(t.shade, 1)],
  ]);
  g.fill();
  g.save();
  g.shadowColor = t.glow;
  g.shadowBlur = 16;
  g.strokeStyle = t.glow;
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(6, 3);
  g.lineTo(w - 6, 3);
  g.stroke();
  g.strokeStyle = t.top;
  for (let x = 30; x < w; x += 60) {
    g.beginPath();
    g.arc(x, h * 0.45, 5, 0, Math.PI * 2);
    g.stroke();
  }
  g.restore();
}

/** Enceinte de concert : caisson noir, membranes, grille. */
export function speaker(c: PaintContext): void {
  const { g, w, h } = c;
  rounded(g, 0, 0, w, h, 8);
  g.fillStyle = vgrad(g, 0, h, [
    [0, '#3a3a40'],
    [1, '#121216'],
  ]);
  g.fill();
  const r = Math.min(w, 120) * 0.32;
  for (let y = r + 20; y < h - r; y += r * 2.4) {
    const x = w / 2;
    g.fillStyle = hgrad(g, x - r, x + r, [
      [0, '#2a2a2e'],
      [0.5, '#5a5a62'],
      [1, '#1a1a1e'],
    ]);
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#0a0a0c';
    g.beginPath();
    g.arc(x, y, r * 0.35, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#5a5a62';
  rounded(g, 0, -2, w, 6, 3);
  g.fill();
}
