// The race script's mistake beats. Each driver carries a mistakeRate from
// their skill vector; when the seeded roll fires, the car runs wide or
// brakes a beat late for a second or two, which is the visible reason the
// field reshuffles without any hidden speed change.

import { rngChance } from '../rng.js';

export function maybeStartMistake(car, race, dt) {
  if (car.mistakeTime > 0) {
    car.mistakeTime -= dt;
    return;
  }
  const perSecond = car.driver.skill.mistakeRate * (race.track.id === 'crane-yard' && car.driver.id === 'bram-kessler' ? 1.8 : 1);
  if (rngChance(car.rngState, perSecond * dt)) {
    car.mistakeTime = 0.9 + car.rngState() * 1.1;
    car.mistakeKind = car.rngState() > 0.5 ? 'ran-wide' : 'late-brake';
  }
}

export function mistakeSpeedFactor(car) {
  if (car.mistakeTime <= 0) return 1;
  return car.mistakeKind === 'ran-wide' ? 0.82 : 0.9;
}

export function mistakeOffsetPush(car) {
  if (car.mistakeTime <= 0) return 0;
  return car.mistakeKind === 'ran-wide' ? 0.5 : 0;
}
