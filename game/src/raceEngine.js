// Race engine: builds a race from state (track, car with upgrades, the
// named field) and advances it one frame — player physics through the
// physics/ modules, AI through ai/, timing through laps/sectors/
// checkpoints, contact through collisions.

import { CONFIG } from './config.js';
import { state, resetRace } from './state.js';
import { buildTrack, findSegment } from './tracks/trackBuilder.js';
import { buildField, updateAiCar, rankField } from './ai/aiState.js';
import { DRIVERS } from './registries.js';
import { applyUpgrades } from './upgrades/upgradeTree.js';
import { updateDrift } from './physics/drift.js';
import { bankDriftCharge, tryFireNitro, updateNitro, nitroTopSpeed, nitroAccelBonus } from './physics/nitro.js';
import { updateSlipstream, slipstreamTopSpeedBonus } from './physics/slipstream.js';
import { speedScaledSteering, isOffRoad } from './physics/grip.js';
import { crossLine, attachRaceHelpers } from './physics/laps.js';
import { updateSectors } from './physics/sectors.js';
import { makeCheckpoints, updateCheckpoints } from './physics/checkpoints.js';
import { collideWithField, scrapeSeverity } from './physics/collisions.js';
import { makePenaltyTracker, updatePenalty, closeLapPenalty } from './physics/penalty.js';
import { makeGhostRecorder, recordGhost } from './physics/ghost.js';
import { beatsForLap, applyBeat } from './ai/raceScript.js';
import { sfx } from './audio/sfxBank.js';
import { onScrape, onNitroFire } from './feel.js';

export function setupRace(trackDef, carDef, opts = {}) {
  const car = applyUpgrades(carDef);
  const drivers = opts.drivers ?? DRIVERS;
  const race = resetRace(trackDef, car, []);
  race.segments = buildTrack(trackDef, state.seed);
  race.trackLength = race.segments.length * CONFIG.segmentLength;
  race.maxSpeed = car.topSpeed;
  race.accel = car.accel;
  race.braking = car.braking;
  race.totalLaps = opts.laps ?? trackDef.laps ?? CONFIG.defaultLaps;
  race.cars = buildField(drivers, trackDef, state.seed);
  race.checkpoints = makeCheckpoints(race.trackLength);
  race.penalties = makePenaltyTracker();
  race.ghostRecorder = makeGhostRecorder();
  race.beatsFired = new Set();
  race.prevPosition = 0;
  race.brakingNow = false;
  attachRaceHelpers(race);
  return race;
}

export function updateRace(race, feel, input, dt) {
  if (race.finished) {
    race.speed = Math.max(0, race.speed - CONFIG.brakingRate * dt);
    race.position += race.speed * dt;
    return;
  }
  race.raceTime += dt;
  if (race.countdown > 0) {
    const before = Math.ceil(race.countdown);
    race.countdown -= dt;
    const after = Math.ceil(race.countdown);
    if (after < before && after > 0) sfx.beep();
    if (race.countdown <= 0 && !race.started) {
      race.started = true;
      sfx.go();
    }
    return;
  }
  race.currentLapTime += dt;
  race.messageTime = Math.max(0, race.messageTime - dt);

  const sub = CONFIG.physicsSubsteps;
  const sdt = dt / sub;
  for (let i = 0; i < sub; i++) stepPlayer(race, feel, input, sdt);
  for (const car of race.cars) updateAiCar(car, race, dt, race.segments, race.trackLength);
  rankField(race);
  updateSlipstream(race, dt);
  bankDriftCharge(race);
  updateSectors(race);
  updatePenalty(race.penalties, race, dt);
  recordGhost(race.ghostRecorder, race, dt);

  const gate = updateCheckpoints(race.checkpoints, race);
  if (gate === 'lap') {
    const clean = closeLapPenalty(race.penalties);
    race.lastLapClean = clean;
    crossLine(race);
    sfx.lap();
    if (race.lap === race.totalLaps) {
      race.message = 'FINAL LAP';
      race.messageTime = 2.4;
    }
    for (const beat of beatsForLap(race.lap, race.track.id)) {
      if (race.beatsFired.has(beat.driverId + beat.lap)) continue;
      race.beatsFired.add(beat.driverId + beat.lap);
      const text = applyBeat(beat, race);
      if (text) { race.message = text; race.messageTime = 2.6; }
    }
  } else if (gate === 'gate') {
    sfx.checkpoint();
  }
}

function stepPlayer(race, feel, input, dt) {
  const segment = findSegment(race.segments, race.position);
  const speedT = race.speed / race.maxSpeed;
  race.brakingNow = input.down;

  // Steering: authority scales with speed; the curve throws the car out.
  const steerAuthority = speedScaledSteering(race);
  const dx = dt * CONFIG.steeringResponse * steerAuthority * (race.drifting ? 1.25 : 1);
  race.playerX += input.steer * dx;
  race.playerX -= dx * speedT * segment.curve * CONFIG.centrifugal * 0.5;
  race.playerX -= dt * speedT * segment.curve * CONFIG.centrifugal * 0.55;

  updateDrift(race, input, dt);

  // Longitudinal: throttle, brake, coast, off-road drag, nitro.
  const topSpeed = Math.min(
    isOffRoad(race) ? CONFIG.offRoadLimit : Infinity,
    nitroTopSpeed(race) + slipstreamTopSpeedBonus(race),
  );
  if (input.up) race.speed += (race.accel + nitroAccelBonus(race)) * dt;
  else if (input.down) race.speed -= race.braking * dt;
  else race.speed -= race.decel * dt;
  if (isOffRoad(race) && race.speed > CONFIG.offRoadLimit) race.speed -= race.offRoadDecel * dt;
  if (race.nitroActive) updateNitro(race, dt);
  race.speed = Math.max(0, Math.min(race.speed, topSpeed));

  race.prevPosition = race.position;
  race.position += race.speed * dt;
  if (race.position >= race.trackLength) race.position -= race.trackLength;

  const overlap = collideWithField(race);
  const sev = scrapeSeverity(overlap);
  if (sev !== 'none') {
    onScrape(feel, sev);
    if (sev === 'hit') sfx.hit();
    else sfx.scrape();
  }
  race.playerX = Math.max(-2.4, Math.min(2.4, race.playerX));
}

export function playerThrottle(input) {
  return input.up ? 1 : 0;
}

export function fireNitroFromInput(race, feel, input) {
  if (input.nitroPressed) {
    if (tryFireNitro(race)) {
      onNitroFire(feel);
      sfx.nitro();
    }
  }
}
