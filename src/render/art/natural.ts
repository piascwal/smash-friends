/* Plateformes naturelles en haute définition : terre herbeuse (herbe, fleurs, cailloux, racines),
   rocher à facettes et mousse, basalte veiné de lave, sable ridé, glace translucide, tronc couché,
   béton de skatepark. */
import { innerShadow, islandPath, rounded, shade, speckle, vgrad, type PaintContext } from './paint';

/** Le corps : île flottante en pointe, ou bloc arrondi. */
function bodyPath(c: PaintContext, depth = 1.2): void {
  if (c.island) islandPath(c.g, c.w, c.h, c.rnd, depth);
  else rounded(c.g, 0, 0, c.w, c.h, 10);
}

function roots(c: PaintContext, color: string): void {
  if (!c.island) return;
  const { g, w, h, rnd } = c;
  g.strokeStyle = color;
  g.lineCap = 'round';
  for (let i = 0; i < w / 50; i++) {
    const x = w * (0.2 + rnd() * 0.6);
    const y = h * (0.7 + rnd() * 0.4);
    g.lineWidth = 2 + rnd() * 3;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(
      x + (rnd() - 0.5) * 30,
      y + 25,
      x + (rnd() - 0.5) * 40,
      y + 45,
      x + (rnd() - 0.5) * 20,
      y + 40 + rnd() * 40,
    );
    g.stroke();
  }
}

function grassCap(c: PaintContext): void {
  const { g, w, t, rnd } = c;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(w, 0);
  for (let x = w; x >= 0; x -= 14) g.lineTo(x, 14 + Math.sin(x * 0.08) * 4 + rnd() * 4);
  g.closePath();
  g.fillStyle = vgrad(g, 0, 22, [
    [0, shade(t.top, 1.25)],
    [1, shade(t.top, 0.7)],
  ]);
  g.fill();
  g.lineCap = 'round';
  for (let i = 0; i < w / 3; i++) {
    const x = rnd() * w;
    g.strokeStyle = shade(t.top, 0.8 + rnd() * 0.6);
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x, 4);
    g.quadraticCurveTo(x + (rnd() - 0.5) * 6, -4, x + (rnd() - 0.5) * 8, -6 - rnd() * 8);
    g.stroke();
  }
  for (let i = 0; i < w / 60; i++) {
    g.fillStyle = ['#ff6b8a', '#ffe14a', '#ffffff', '#b38cff'][Math.floor(rnd() * 4)]!;
    g.beginPath();
    g.arc(rnd() * w, -6 - rnd() * 4, 2.5, 0, Math.PI * 2);
    g.fill();
  }
}

function stones(c: PaintContext, n: number): void {
  const { g, w, h, rnd } = c;
  for (let i = 0; i < n; i++) {
    const x = rnd() * w;
    const y = 24 + rnd() * h * 0.7;
    const r = 4 + rnd() * 9;
    g.fillStyle = shade('#8a8378', 0.8 + rnd() * 0.4);
    g.beginPath();
    g.ellipse(x, y, r, r * 0.7, rnd(), 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.25)';
    g.beginPath();
    g.ellipse(x - r * 0.25, y - r * 0.25, r * 0.45, r * 0.25, 0, 0, Math.PI * 2);
    g.fill();
  }
}

export function earth(c: PaintContext): void {
  const { g, w, h, t } = c;
  roots(c, shade(t.side, 0.5));
  bodyPath(c);
  g.fillStyle = vgrad(g, 0, h * 1.2, [
    [0, shade(t.side, 1.05)],
    [1, shade(t.side, 0.45)],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = shade(t.side, 0.75, 0.6);
  g.lineWidth = 3;
  for (let y = 30; y < h * 1.2; y += 22) {
    g.beginPath();
    for (let x = 0; x <= w; x += 20) g.lineTo(x, y + Math.sin(x * 0.03 + y) * 5);
    g.stroke();
  }
  stones(c, w / 45);
  g.restore();
  innerShadow(g, w, 12, 22);
  grassCap(c);
}

export function rock(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  bodyPath(c, 1.1);
  g.fillStyle = vgrad(g, 0, h * 1.1, [
    [0, shade(t.side, 1.1)],
    [1, shade(t.side, 0.5)],
  ]);
  g.fill();
  g.save();
  g.clip();
  for (let i = 0; i < w / 30; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.15)';
    const x = rnd() * w;
    const y = rnd() * h;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + 20 + rnd() * 40, y + rnd() * 20);
    g.lineTo(x + rnd() * 30, y + 25 + rnd() * 30);
    g.closePath();
    g.fill();
  }
  g.strokeStyle = shade(t.shade, 1, 0.6);
  g.lineWidth = 2;
  for (let i = 0; i < w / 80; i++) {
    let x = rnd() * w;
    let y = 10 + rnd() * h * 0.5;
    g.beginPath();
    g.moveTo(x, y);
    for (let k = 0; k < 4; k++) g.lineTo((x += (rnd() - 0.5) * 20), (y += 8 + rnd() * 10));
    g.stroke();
  }
  g.restore();
  g.fillStyle = vgrad(g, 0, 8, [
    [0, shade(t.top, 1.2)],
    [1, shade(t.top, 0.9)],
  ]);
  rounded(g, 0, 0, w, 8, 4);
  g.fill();
  speckle(g, w, 10, c.rnd, ['#6fae3a', '#5a9a2e'], w / 12, 4);
}

export function basalt(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  bodyPath(c, 1.1);
  g.fillStyle = vgrad(g, 0, h * 1.1, [
    [0, shade(t.side, 1.2)],
    [1, shade(t.shade, 1)],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = '#ff8a1a';
  g.shadowColor = '#ff5a00';
  g.shadowBlur = 10;
  g.lineWidth = 2.5;
  for (let i = 0; i < w / 50; i++) {
    let x = rnd() * w;
    let y = 14 + rnd() * h * 0.5;
    g.beginPath();
    g.moveTo(x, y);
    for (let k = 0; k < 5; k++) g.lineTo((x += (rnd() - 0.5) * 24), (y += 6 + rnd() * 10));
    g.stroke();
  }
  g.restore();
  g.fillStyle = shade(t.top, 1.1);
  rounded(g, 0, 0, w, 7, 3);
  g.fill();
}

export function sand(c: PaintContext): void {
  const { g, w, h, t } = c;
  bodyPath(c, 1.1);
  g.fillStyle = vgrad(g, 0, h * 1.1, [
    [0, shade(t.top, 1.1)],
    [0.25, t.top],
    [1, shade(t.side, 0.7)],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = 'rgba(255,255,255,0.35)';
  g.lineWidth = 2;
  for (let y = 10; y < h; y += 16) {
    g.beginPath();
    for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + y * 0.3) * 3);
    g.stroke();
  }
  g.restore();
  bodyPath(c, 1.1);
  speckle(g, w, h, c.rnd, ['#fff4dc', '#c89a5a', '#f0b0a0'], w / 6, 1.6);
}

export function ice(c: PaintContext): void {
  const { g, w, h, t, rnd } = c;
  for (let i = 0; i < w / 30; i++) {
    const x = rnd() * w;
    const len = 12 + rnd() * 30;
    g.fillStyle = vgrad(g, h * 0.9, h * 0.9 + len, [
      [0, shade(t.top, 1.1, 0.9)],
      [1, 'rgba(255,255,255,0)'],
    ]);
    g.beginPath();
    g.moveTo(x - 5, h * 0.85);
    g.lineTo(x + 5, h * 0.85);
    g.lineTo(x, h * 0.85 + len);
    g.fill();
  }
  rounded(g, 0, 0, w, h, 14);
  g.fillStyle = vgrad(g, 0, h, [
    [0, shade(t.top, 1.05, 0.95)],
    [1, shade(t.side, 0.6, 0.9)],
  ]);
  g.fill();
  g.save();
  g.clip();
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 3;
  for (let i = 0; i < w / 60; i++) {
    const x = rnd() * w;
    g.beginPath();
    g.moveTo(x, 8);
    g.lineTo(x + 30, h * 0.7);
    g.stroke();
  }
  g.restore();
  g.fillStyle = '#ffffff';
  rounded(g, 0, -3, w, 8, 4);
  g.fill();
}
