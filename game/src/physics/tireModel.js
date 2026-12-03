// Tyre model, simplified Pacejka shape. Lateral force follows the magic
// formula curve F = sin(C * atan(B * slip)): grip rises with slip angle,
// peaks, then falls away — which is why a held drift keeps some bite and
// why mashing the steering at full lock goes slower, not faster.

import { CONFIG } from '../config.js';

const PACEJKA_B = 10.0;  // stiffness factor
const PACEJKA_C = 1.9;   // shape factor

export function magicFormula(slip) {
  return Math.sin(PACEJKA_C * Math.atan(PACEJKA_B * slip));
}

export function surfaceGrip(surface) {
  if (surface === 'wet') return CONFIG.tireGripWet;
  return CONFIG.tireGripRoad;
}

export function gripFor(race, segment) {
  const base = segment.surface === 'wet' ? CONFIG.tireGripWet : CONFIG.tireGripRoad;
  const offRoad = Math.abs(race.playerX) > 1;
  if (offRoad) return CONFIG.tireGripGrass;
  return base * race.car.grip;
}

export function lateralResponse(race, segment, steerInput) {
  // Convert the steering input into a slip demand and read the force the
  // tyre can actually return; the difference is what the player feels as
  // understeer when they ask for more than the tyre has.
  const grip = gripFor(race, segment);
  const slip = steerInput * 0.14 * (race.drifting ? 1.9 : 1);
  const force = magicFormula(slip) * grip;
  return force;
}
