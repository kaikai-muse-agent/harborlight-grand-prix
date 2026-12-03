// Velocity decomposition grip model. The car's travel is split into a
// forward component along its heading and a lateral component; the lateral
// part decays at the tyre's grip rate. High grip pins the car to its line,
// low grip (drift, wet, grass) lets the tail step out and stay out.

import { gripFor } from './tireModel.js';

export function decayLateral(lateral, race, segment, dt) {
  const grip = gripFor(race, segment) * (race.drifting ? 0.34 : 1);
  return lateral * Math.exp(-grip * dt);
}

export function speedScaledSteering(race) {
  // Steering authority scales with speed: nothing at a standstill, eager
  // at town speed, deliberately calmer at full chat so a tap is not a spin.
  const t = race.speed / race.maxSpeed;
  if (t <= 0) return 0;
  const authority = Math.min(1, t * 3.2) * (1 - 0.35 * Math.max(0, t - 0.7) / 0.3);
  return authority;
}

export function isOffRoad(race) {
  return Math.abs(race.playerX) > 1;
}
