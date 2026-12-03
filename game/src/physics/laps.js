// Lap timing: the lap only counts when the car crosses the start line
// having passed every checkpoint in order (checkpoints.js). Lap times feed
// the HUD's current/last/best read-out and the records screen.

import { recordLap } from '../records.js';
import { state } from '../state.js';

export function crossLine(race) {
  const lapTime = race.currentLapTime;
  race.lapTimes.push(lapTime);
  race.lastLapTime = lapTime;
  if (!race.bestLapTime || lapTime < race.bestLapTime) race.bestLapTime = lapTime;
  recordLap(race.track.id, lapTime, race.sectorTimes.slice());
  race.currentLapTime = 0;
  race.sectorTimes = [];
  race.sectorIndex = 0;
  race.sectorStart = 0;
  race.lap += 1;
  if (race.lap > race.totalLaps && !race.finished) {
    race.finished = true;
    race.finishTime = race.raceTime;
  }
  return lapTime;
}

export function lapProgress(race) {
  return race.position / race.trackLength;
}

export function lapsRemaining(race) {
  return Math.max(0, race.totalLaps - race.lap + 1);
}

export function playerTotalDistance(race) {
  return (race.lap - 1) * race.trackLength + race.position;
}

export function attachRaceHelpers(race) {
  race.playerTotalDistance = () => playerTotalDistance(race);
  race.lapDistance = (car) => playerTotalDistance(race) - car.totalDistance;
  void state;
  return race;
}
