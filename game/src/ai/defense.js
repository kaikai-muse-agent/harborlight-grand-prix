// Defensive driving for drivers whose file says they defend the line:
// when the player closes within striking distance, the car moves once
// toward the inside of the coming corner — one move, announced by its
// brake lights, never a weave.

import { CONFIG } from '../config.js';

export function defenseOffset(car, race) {
  const segIndex = Math.floor(car.z / CONFIG.segmentLength) % race.segments.length;
  let lookAhead = 0;
  for (let i = 0; i < 14; i++) {
    const s = race.segments[(segIndex + i) % race.segments.length];
    if (Math.abs(s.curve) > 1.5) { lookAhead = Math.sign(s.curve); break; }
  }
  if (lookAhead === 0) return car.offset;
  // Inside of a right-hand bend is the right side of the road.
  const inside = lookAhead > 0 ? 0.55 : -0.55;
  return car.offset + (inside - car.offset) * 0.6;
}

export function defenseActive(car, race) {
  void CONFIG;
  return car.state === 'defend';
}
