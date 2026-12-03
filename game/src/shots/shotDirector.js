// Screenshot director: the ?shot= protocol the maker's screenshot script
// uses. It only arranges real game state — a race set up through the same
// setupRace the player uses, cars staged by distance, the autopilot
// driving — then freezes the frame. Nothing is drawn for the camera that
// the game cannot draw for a player.
//
//   ?shot=cover      Harbor Dusk, lap 2, nitro lit, Vex alongside
//   ?shot=garage     the garage with the upgrade tree open
//   ?shot=drift      Harbor Night, a held drift with sparks and charge
//   ?shot=standings  the Harborlight Cup table after two races
//   ?seed=20261203   world seed (default)
//   ?freeze=1        stop the clock once staged (the shooter sets it)

import { state, gotoScreen } from '../state.js';
import { trackById, carById, cupById } from '../registries.js';
import { setupRace } from '../raceEngine.js';
import { stageCarAt } from './autopilot.js';

export function parseShotParams() {
  const q = new URLSearchParams(window.location.search);
  return {
    shot: q.get('shot'),
    seed: q.get('seed') ? parseInt(q.get('seed'), 10) : null,
    freeze: q.get('freeze') === '1',
    god: q.get('god') === '1',
  };
}

export function stageShot(name) {
  if (!name) return false;
  if (name === 'garage') {
    state.credits = 2500;
    state.upgrades = { engine: 2, tires: 1, nitro: 1, body: 0 };
    state.garageTab = 'engine';
    gotoScreen('garage');
    return true;
  }
  if (name === 'standings') {
    const cup = cupById('harborlight-cup');
    state.cupId = cup.id;
    state.cupRaceIndex = 2;
    state.cupPoints = {
      YOU: 18, 'vex-marlowe': 16, 'odile-fenn': 14, 'suki-tanaka': 11,
      'bram-kessler': 9, 'ines-duarte': 8, 'pavel-ostrov': 6, 'milo-hargreaves': 3,
    };
    gotoScreen('standings');
    return true;
  }
  if (name === 'cover' || name === 'drift') {
    const track = trackById(name === 'cover' ? 'harbor-dusk' : 'harbor-night');
    const race = setupRace(track, carById(state.carId));
    if (name === 'cover') {
      stageCarAt(race, 0.415, 0.18, 0.82);
      race.lap = 2;
      race.currentLapTime = 41.26;
      race.lastLapTime = 78.42;
      race.bestLapTime = 77.9;
      race.nitro = 0.72;
      race.nitroActive = true;
      race.place = 3;
      race.raceTime = 96;
      // Vex alongside, slightly ahead and to the right; Fenn behind.
      placeAi(race, 'vex-marlowe', 1500, 0.55, 0.9);
      placeAi(race, 'odile-fenn', -1900, -0.5, 0.8);
      placeAi(race, 'suki-tanaka', 3600, -0.35, 0.86);
      race.cars.forEach((c, i) => { c.place = [2, 4, 1][i] ?? i + 2; });
    } else {
      stageCarAt(race, 0.565, -0.35, 0.66);
      race.lap = 2;
      race.currentLapTime = 33.8;
      race.lastLapTime = 81.15;
      race.bestLapTime = 80.02;
      race.drifting = true;
      race.driftAngle = -0.4;
      race.driftCharge = 0.58;
      race.driftTime = 6.4;
      race.nitro = 0.38;
      race.place = 4;
      race.raceTime = 74;
      placeAi(race, 'bram-kessler', 2100, 0.4, 0.7);
      placeAi(race, 'ines-duarte', -1500, 0.55, 0.62);
      race.cars.forEach((c, i) => { c.place = i + 2; });
    }
    gotoScreen('race');
    return true;
  }
  return false;
}

function placeAi(race, driverId, aheadBy, offset, speedFrac) {
  const car = race.cars.find((c) => c.driver.id === driverId);
  if (!car) return;
  const base = (race.lap - 1) * race.trackLength + race.position;
  car.totalDistance = base + aheadBy;
  car.z = ((car.totalDistance % race.trackLength) + race.trackLength) % race.trackLength;
  car.offset = offset;
  car.speed = race.maxSpeed * speedFrac;
  car.lap = race.lap;
}
