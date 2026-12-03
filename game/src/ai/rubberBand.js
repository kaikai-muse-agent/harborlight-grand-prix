// Skill-based dynamic competition balance, after the published Pure
// approach: the game never scales an AI car's raw speed by distance.
// Instead each driver's skill effectiveness breathes inside a narrow band
// (plus/minus 4 percent, CONFIG.rubberBandCap) depending on how the race
// is going, and the visible reasons a car gains are the slipstream and
// later braking points modelled elsewhere. The cap is printed in the
// garage and the how-to screen: the system is honest about its limits.

import { CONFIG } from '../config.js';

export function rubberBandFactor(car, race) {
  const gap = car.totalDistance - race.playerTotalDistance();
  const field = CONFIG.maxSpeed * 14; // roughly fourteen seconds of road
  const t = Math.max(-1, Math.min(1, gap / field));
  // A car far ahead eases its skill use; a car far behind leans on it.
  // The player experiences this as traffic that races, not a wall.
  return 1 - t * CONFIG.rubberBandCap * (car.driver.skill.consistency);
}

export function rubberBandDescription() {
  return `AI pace breathes within ±${Math.round(CONFIG.rubberBandCap * 100)}% by skill, never by teleport or raw speed scaling.`;
}
