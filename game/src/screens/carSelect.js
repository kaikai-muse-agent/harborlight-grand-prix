// Car select: the three player cars with their attribute trade-offs and
// prices. Reached from the race brief; the garage owns buying, this
// screen owns choosing for the next race.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { CARS } from '../registries.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';
import { drawCar } from '../render/carSprite.js';
import { boughtCars } from './garage.js';

export function drawCarSelect(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawTitleBlock(ctx, width, 'CHOOSE YOUR CAR', 'Each car trades speed, grip and drift differently.');
  CARS.forEach((car, i) => {
    const x = 90 + i * 390;
    const owned = boughtCars().includes(car.id);
    const selected = state.menuIndex === i;
    ctx.fillStyle = selected ? 'rgba(245,165,36,0.14)' : PALETTE.ui.panel;
    ctx.fillRect(x, 180, 350, 380);
    ctx.strokeStyle = selected ? PALETTE.ui.accent : PALETTE.ui.panelEdge;
    ctx.strokeRect(x, 180, 350, 380);
    drawCar(ctx, x + 175, 300, 230, car.paint, { silhouette: car.silhouette });
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(car.name, x + 175, 420);
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '13px sans-serif';
    ctx.fillText(car.tagline, x + 175, 444);
    ctx.font = '14px monospace';
    ctx.fillStyle = PALETTE.ui.text;
    ctx.fillText(`TOP ${Math.round(car.topSpeed / 50)} km/h · GRIP ${Math.round(car.grip * 100)}%`, x + 175, 478);
    ctx.fillText(`DRIFT ${Math.round(car.driftFactor * 100)}% · NITRO ${Math.round(car.nitroCapacity * 100)}%`, x + 175, 500);
    ctx.fillStyle = owned ? PALETTE.ui.good : PALETTE.ui.accent;
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(owned ? (state.carId === car.id ? 'SELECTED' : 'OWNED') : `${car.price} CR IN THE GARAGE`, x + 175, 534);
  });
  drawFooter(ctx, width, height, 'LEFT/RIGHT choose · ENTER confirm · ESC back');
}

export function updateCarSelect(input) {
  if (input.leftPressed) state.menuIndex = (state.menuIndex - 1 + CARS.length) % CARS.length;
  if (input.rightPressed) state.menuIndex = (state.menuIndex + 1) % CARS.length;
  if (input.confirmPressed) {
    const car = CARS[state.menuIndex];
    if (boughtCars().includes(car.id)) {
      state.carId = car.id;
      gotoScreen('raceBrief');
    }
  }
  if (input.backPressed) gotoScreen('raceBrief');
}
