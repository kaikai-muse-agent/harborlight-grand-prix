// Car-to-car contact: same segment, overlapping laterally. A scrape costs
// a little speed and kicks the camera (feel), a square hit costs more and
// pushes both cars apart. No car ever stops dead — races stay races.

import { CONFIG } from '../config.js';

function overlapPercent(a, b, widthA, widthB) {
  const overlap = (widthA + widthB) / 2 - Math.abs(a - b);
  return Math.max(0, overlap / Math.min(widthA, widthB));
}

export function collideWithField(race) {
  const playerSeg = Math.floor(race.position / CONFIG.segmentLength);
  let worst = 0;
  for (const car of race.cars) {
    if (car.finished) continue;
    const carSeg = Math.floor(((car.z % race.trackLength) + race.trackLength) % race.trackLength / CONFIG.segmentLength);
    const segGap = Math.abs(carSeg - playerSeg);
    if (segGap > 1 && segGap < race.segments.length - 1) continue;
    const o = overlapPercent(race.playerX, car.offset, 0.62, 0.62);
    if (o > 0) {
      worst = Math.max(worst, o);
      const push = (race.playerX <= car.offset ? -1 : 1) * o * 0.35;
      race.playerX += push;
      car.offset -= push * 0.5;
      race.speed = Math.min(race.speed, Math.max(car.speed, race.speed) + (race.speed - car.speed) * 0.4 * o);
      race.cameraShake = Math.min(1, race.cameraShake + o * 0.7);
    }
  }
  return worst;
}

export function scrapeSeverity(overlap) {
  if (overlap <= 0) return 'none';
  return overlap > 0.45 ? 'hit' : 'scrape';
}
