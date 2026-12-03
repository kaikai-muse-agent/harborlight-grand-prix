// Slipstream: sitting in the wake cone directly behind another car gives
// a small top-speed gain and slowly charges the nitro tank. It is the
// visible, explainable catch-up mechanic the AI balance leans on instead
// of hidden speed changes.

import { CONFIG } from '../config.js';
import { addSlipstreamCharge } from './nitro.js';

export function carInWake(race, car) {
  const ahead = car.totalDistance - race.playerTotalDistance();
  if (ahead <= 0 || ahead > 3000) return false;
  const lateralGap = Math.abs(car.offset - race.playerX);
  return lateralGap < 0.45;
}

export function updateSlipstream(race, dt) {
  race.slipstreaming = race.cars.some((car) => !car.finished && carInWake(race, car));
  if (race.slipstreaming) addSlipstreamCharge(race, dt);
  return race.slipstreaming;
}

export function slipstreamTopSpeedBonus(race) {
  return race.slipstreaming ? race.maxSpeed * CONFIG.slipstreamGain : 0;
}
