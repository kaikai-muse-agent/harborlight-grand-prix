// Sector timing: the track is split into thirds by the builder. Crossing
// a sector boundary closes the current sector and opens the next; the HUD
// shows the delta against the player's best sector in red or green, which
// is the cheapest honest depth evidence on screen.

import { findSegment } from '../tracks/trackBuilder.js';

export function currentSector(race) {
  return findSegment(race.segments, race.position).sector;
}

export function updateSectors(race) {
  const sector = currentSector(race);
  if (sector !== race.sectorIndex) {
    const t = race.currentLapTime - race.sectorStart;
    race.sectorTimes[race.sectorIndex] = t;
    const best = race.bestSectors[race.sectorIndex];
    race.lastSectorDelta = best ? t - best : 0;
    if (!best || t < best) race.bestSectors[race.sectorIndex] = t;
    race.sectorIndex = sector;
    race.sectorStart = race.currentLapTime;
    return { closed: true, delta: race.lastSectorDelta };
  }
  return { closed: false, delta: race.lastSectorDelta ?? 0 };
}

export function sectorDeltaText(race) {
  const d = race.lastSectorDelta ?? 0;
  if (!d) return '';
  return `SECTOR ${d < 0 ? '' : '+'}${d.toFixed(2)}`;
}
