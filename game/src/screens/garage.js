// The garage: the player's car on a turntable panel, its four attribute
// bars, and the upgrade tree — four lines of four parts, each part showing
// the exact old-to-new numbers it changes. This screen is the game's
// depth evidence, so every number on it comes from the part files.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { CARS, carById } from '../registries.js';
import { UPGRADE_LINES, nextPart, buyNext, applyUpgrades } from '../upgrades/upgradeTree.js';
import { drawMenuBackground, drawTitleBlock, drawFooter, drawCredits } from './menuKit.js';
import { drawCar } from '../render/carSprite.js';
import { sfx } from '../audio/sfxBank.js';
import { saveGame } from '../save.js';

const LINES = ['engine', 'tires', 'nitro', 'body'];

function statBar(ctx, x, y, label, value, max, unit) {
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.font = '14px sans-serif';
  ctx.fillText(label, x, y);
  ctx.fillStyle = 'rgba(20, 28, 48, 0.9)';
  ctx.fillRect(x + 100, y - 11, 230, 12);
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.fillRect(x + 100, y - 11, 230 * Math.min(1, value / max), 12);
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = '13px monospace';
  ctx.fillText(`${value}${unit}`, x + 342, y);
}

export function drawGarage(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawTitleBlock(ctx, width, 'THE GARAGE', 'Buy parts with race credits. Every part changes a real number.');
  drawCredits(ctx, width);
  const car = carById(state.carId);
  const tuned = applyUpgrades(car);
  // Car panel.
  ctx.fillStyle = PALETTE.ui.panel;
  ctx.fillRect(60, 150, 470, 336);
  ctx.strokeStyle = PALETTE.ui.panelEdge;
  ctx.strokeRect(60, 150, 470, 336);
  drawCar(ctx, 295, 252, 280, car.paint, { silhouette: car.silhouette });
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText(`${car.name} — ${car.maker}`, 295, 330);
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.font = '14px sans-serif';
  ctx.fillText(car.tagline, 295, 354);
  statBar(ctx, 84, 388, 'TOP SPEED', Math.round(tuned.topSpeed / 50), 280, ' km/h');
  statBar(ctx, 84, 414, 'ACCEL', Math.round(tuned.accel), 3600, '');
  statBar(ctx, 84, 440, 'GRIP', Math.round(tuned.grip * 100), 130, '%');
  statBar(ctx, 84, 466, 'NITRO', Math.round(tuned.nitroCapacity * 100), 140, '%');

  // Upgrade lines.
  const tab = state.garageTab;
  let y = 176;
  for (const line of LINES) {
    const def = UPGRADE_LINES[line];
    const owned = state.upgrades[line] ?? 0;
    const active = line === tab;
    ctx.fillStyle = active ? 'rgba(245, 165, 36, 0.16)' : 'rgba(8, 13, 28, 0.55)';
    ctx.fillRect(570, y - 24, 650, 66);
    if (active) { ctx.fillStyle = PALETTE.ui.accent; ctx.fillRect(570, y - 24, 5, 66); }
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`${def.name} — Tier ${owned}/4`, 590, y);
    const next = nextPart(line);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = PALETTE.ui.dim;
    if (next) {
      ctx.fillText(`${next.name}: ${next.stat} ${next.from} → ${next.to}   ·   ${next.price} CR`, 590, y + 22);
      ctx.fillText(next.text, 590, y + 40);
    } else {
      ctx.fillText('Line complete. This is as good as it gets.', 590, y + 22);
    }
    // Tier pips.
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i < owned ? PALETTE.ui.accent : '#31405e';
      ctx.fillRect(1150 + i * 16, y - 16, 11, 11);
    }
    y += 76;
  }
  // Car switcher row.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('YOUR CARS', 570, y + 6);
  CARS.forEach((c, i) => {
    const x = 570 + i * 218;
    const ownedCar = c.price === 0 || (state.credits >= 0 && state.carId === c.id) || boughtCars().includes(c.id);
    ctx.fillStyle = state.carId === c.id ? 'rgba(245,165,36,0.2)' : 'rgba(8,13,28,0.55)';
    ctx.fillRect(x, y + 16, 202, 52);
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(c.name, x + 10, y + 38);
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '12px sans-serif';
    ctx.fillText(ownedCar ? (state.carId === c.id ? 'SELECTED' : 'OWNED — press ' + (i + 1)) : `${c.price} CR — press ${i + 1}`, x + 10, y + 58);
  });
  drawFooter(ctx, width, height, 'UP/DOWN choose line · ENTER buy next part · 1-3 switch car · ESC back');
}

const bought = new Set(['harbor-comet']);
export function boughtCars() {
  return [...bought];
}

export function updateGarage(input) {
  const idx = LINES.indexOf(state.garageTab);
  if (input.upPressed) state.garageTab = LINES[(idx - 1 + LINES.length) % LINES.length];
  if (input.downPressed) state.garageTab = LINES[(idx + 1) % LINES.length];
  if (input.confirmPressed) {
    const res = buyNext(state.garageTab);
    if (res.ok) sfx.buy();
    else sfx.denied();
  }
  for (let i = 0; i < CARS.length; i++) {
    if (input.numberPressed === i + 1) {
      const car = CARS[i];
      if (bought.has(car.id)) {
        state.carId = car.id;
      } else if (state.credits >= car.price) {
        state.credits -= car.price;
        bought.add(car.id);
        state.carId = car.id;
        sfx.buy();
      } else {
        sfx.denied();
      }
      saveGame();
    }
  }
  if (input.backPressed) gotoScreen('title');
}
