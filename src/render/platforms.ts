/* Les plateformes, dessinées en haute définition selon ce qu'elles représentent (terre herbeuse, toit,
   château, ponton, carlingue, branche, auvent, nuage, champignon…), préparées une fois. */
import type { Platform } from '../sim/stage/platforms';
import type { Material, PlatformLook, Theme } from '../sim/stage/types';
import { castle, house, hull, metal, neon, speaker, wood } from './art/built';
import { barrel, concrete, log } from './art/logs';
import { basalt, earth, ice, rock, sand } from './art/natural';
import { RES, seeded, type PaintContext } from './art/paint';
import { awning, branch, cloud, girder, mushroom, plank } from './art/thin';

interface LookSpec {
  paint: (c: PaintContext) => void;
  /** Débords en unités du monde : côtés, dessus, dessous. */
  pad: [number, number, number];
}

const LOOKS: Record<PlatformLook, LookSpec> = {
  earth: { paint: earth, pad: [16, 20, 100] },
  rock: { paint: rock, pad: [12, 12, 30] },
  basalt: { paint: basalt, pad: [16, 12, 30] },
  sand: { paint: sand, pad: [12, 10, 30] },
  ice: { paint: ice, pad: [10, 10, 50] },
  log: { paint: log, pad: [10, 12, 10] },
  concrete: { paint: concrete, pad: [8, 8, 6] },
  house: { paint: house, pad: [30, 10, 6] },
  castle: { paint: castle, pad: [6, 24, 6] },
  wood: { paint: wood, pad: [6, 6, 6] },
  metal: { paint: metal, pad: [6, 6, 6] },
  neon: { paint: neon, pad: [20, 20, 20] },
  hull: { paint: hull, pad: [80, 10, 10] },
  speaker: { paint: speaker, pad: [6, 6, 6] },
  plank: { paint: plank, pad: [6, 6, 34] },
  branch: { paint: branch, pad: [16, 20, 20] },
  awning: { paint: awning, pad: [6, 6, 30] },
  cloud: { paint: cloud, pad: [20, 30, 20] },
  girder: { paint: girder, pad: [6, 6, 6] },
  mushroom: { paint: mushroom, pad: [12, 30, 80] },
  barrel: { paint: barrel, pad: [10, 12, 6] },
};

const SOLID_BY_MATERIAL: Record<Material, PlatformLook> = {
  pierre: 'rock',
  herbe: 'earth',
  bois: 'wood',
  metal: 'metal',
  neon: 'neon',
  sable: 'sand',
  glace: 'ice',
};

const THIN_BY_MATERIAL: Record<Material, PlatformLook> = {
  pierre: 'plank',
  herbe: 'branch',
  bois: 'plank',
  metal: 'girder',
  neon: 'girder',
  sable: 'plank',
  glace: 'girder',
};

export const lookOfPlatform = (p: Platform, t: Theme): PlatformLook =>
  p.def.look ?? (p.solid ? SOLID_BY_MATERIAL : THIN_BY_MATERIAL)[t.material];

interface Art {
  canvas: HTMLCanvasElement;
  pad: [number, number, number];
}

const cache = new WeakMap<Platform, Art>();

function platformArt(p: Platform, t: Theme): Art {
  let art = cache.get(p);
  if (art) return art;
  const spec = LOOKS[lookOfPlatform(p, t)];
  const [px, top, bottom] = spec.pad;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil((p.w + px * 2) * RES);
  canvas.height = Math.ceil((p.h + top + bottom) * RES);
  const g = canvas.getContext('2d')!;
  g.scale(RES, RES);
  g.translate(px, top);
  // ombre portée douce sous la plateforme
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)';
  g.shadowBlur = 18;
  g.shadowOffsetY = 10;
  const island = p.solid && (p.def.shape ?? 'island') === 'island';
  spec.paint({ g, w: p.w, h: p.h, t, rnd: seeded(p.def.x * 3 + p.def.y * 7 + p.w), island });
  g.restore();
  art = { canvas, pad: spec.pad };
  cache.set(p, art);
  return art;
}

export function drawPlatforms(ctx: CanvasRenderingContext2D, platforms: readonly Platform[], t: Theme): void {
  for (const p of platforms) {
    const { canvas, pad } = platformArt(p, t);
    ctx.drawImage(canvas, p.x - pad[0], p.y - pad[1], p.w + pad[0] * 2, p.h + pad[1] + pad[2]);
  }
}
