// The upgrade tree: four lines (engine, tyres, nitro, body) of four tiers
// each — sixteen parts, one file per part. Buying a tier applies its stat
// change to the player's car; the garage screen draws the old-to-new
// arrows straight from these definitions, so the shop and the physics
// can never disagree.

import { engine1 } from './engine1.js';
import { engine2 } from './engine2.js';
import { engine3 } from './engine3.js';
import { engine4 } from './engine4.js';
import { tires1 } from './tires1.js';
import { tires2 } from './tires2.js';
import { tires3 } from './tires3.js';
import { tires4 } from './tires4.js';
import { nitro1 } from './nitro1.js';
import { nitro2 } from './nitro2.js';
import { nitro3 } from './nitro3.js';
import { nitro4 } from './nitro4.js';
import { body1 } from './body1.js';
import { body2 } from './body2.js';
import { body3 } from './body3.js';
import { body4 } from './body4.js';
import { state } from '../state.js';
import { saveGame } from '../save.js';

export const UPGRADE_LINES = {
  engine: { name: 'Engine', parts: [engine1, engine2, engine3, engine4] },
  tires: { name: 'Tyres', parts: [tires1, tires2, tires3, tires4] },
  nitro: { name: 'Nitro', parts: [nitro1, nitro2, nitro3, nitro4] },
  body: { name: 'Body', parts: [body1, body2, body3, body4] },
};

export const ALL_PARTS = Object.values(UPGRADE_LINES).flatMap((l) => l.parts);

export function nextPart(line) {
  const owned = state.upgrades[line] ?? 0;
  return UPGRADE_LINES[line].parts[owned] ?? null;
}

export function buyNext(line) {
  const part = nextPart(line);
  if (!part) return { ok: false, reason: 'maxed' };
  if (state.credits < part.price) return { ok: false, reason: 'credits' };
  state.credits -= part.price;
  state.upgrades[line] = part.tier;
  saveGame();
  return { ok: true, part };
}

export function applyUpgrades(car) {
  const out = { ...car };
  for (const part of ALL_PARTS) {
    if ((state.upgrades[part.line] ?? 0) < part.tier) continue;
    if (part.stat === 'accel') out.accel = part.to;
    if (part.stat === 'topSpeed') out.topSpeed = part.to;
    if (part.stat === 'grip') out.grip = car.grip * part.to;
    if (part.stat === 'driftFactor') out.driftFactor = car.driftFactor * part.to;
    if (part.stat === 'nitroCapacity') out.nitroCapacity = car.nitroCapacity * part.to;
    if (part.stat === 'braking') out.braking = part.to;
    if (part.stat === 'weight') out.weight = part.to;
  }
  return out;
}

export function totalSpent() {
  return ALL_PARTS.filter((p) => (state.upgrades[p.line] ?? 0) >= p.tier).reduce((s, p) => s + p.price, 0);
}
