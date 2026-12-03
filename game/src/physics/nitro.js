// Nitro: a three-segment tank fed by drifting (drift.js) and slipstream
// (slipstream.js). Spending a full segment fires the boost: extra
// acceleration, a higher top speed, an FOV kick (camera.js) and a flame
// (particles.js) — three feedbacks from one press, or it does not count.

import { CONFIG } from '../config.js';

export function bankDriftCharge(race) {
  if (!race.driftSettled) return 0;
  race.driftSettled = false;
  const gained = race.driftCharge / CONFIG.nitroSegments * race.car.nitroCapacity;
  race.driftCharge = 0;
  const before = race.nitro;
  race.nitro = Math.min(1, race.nitro + gained);
  return race.nitro - before;
}

export function addSlipstreamCharge(race, dt) {
  race.nitro = Math.min(1, race.nitro + dt * 0.045);
}

export function nitroSegmentsFull(race) {
  return Math.floor(race.nitro * CONFIG.nitroSegments + 1e-6);
}

export function tryFireNitro(race) {
  const seg = 1 / CONFIG.nitroSegments;
  if (race.nitroActive) return false;
  if (race.nitro < seg - 1e-6) return false;
  race.nitroActive = true;
  race.fovKick = Math.min(1, race.fovKick + 0.9);
  return true;
}

export function updateNitro(race, dt) {
  if (!race.nitroActive) return;
  race.nitro -= CONFIG.nitroDrainPerSecond * dt * (1 / CONFIG.nitroSegments) * CONFIG.nitroSegments * 0.34;
  race.nitro -= dt * 0.11;
  if (race.nitro <= 0) {
    race.nitro = 0;
    race.nitroActive = false;
  }
  const floor = (nitroSegmentsFull(race)) / CONFIG.nitroSegments;
  if (!race.nitroActive) return;
  if (race.nitro < floor - 1 / CONFIG.nitroSegments + 1e-6 && race.nitro < (nitroSegmentsFull(race) + 1) / CONFIG.nitroSegments - 1) {
    // Boost ends when the spent segment is gone.
    if (race.nitro <= floor) race.nitroActive = false;
  }
}

export function nitroTopSpeed(race) {
  return race.maxSpeed + (race.nitroActive ? CONFIG.nitroTopSpeedBonus : 0);
}

export function nitroAccelBonus(race) {
  return race.nitroActive ? CONFIG.nitroBoostAccel : 0;
}
