// AI car factory and per-frame update. Each AI car follows the racing
// line (physics/raceLine.js), runs a four-state machine (cruise, attack,
// defend, recover) and is paced by its driver's skill vector. Behaviour
// differences between drivers live in their files under ai/drivers/.

import { CONFIG } from '../config.js';
import { mulberry32 } from '../rng.js';
import { racingLineOffset, cornerSpeedFactor } from '../physics/raceLine.js';
import { rubberBandFactor } from './rubberBand.js';
import { maybeStartMistake, mistakeSpeedFactor } from './mistakeScript.js';
import { overtakeOffset } from './overtake.js';
import { defenseOffset } from './defense.js';

export const AI_STATES = { CRUISE: 'cruise', ATTACK: 'attack', DEFEND: 'defend', RECOVER: 'recover' };

export function makeAiCar(driver, gridIndex, track, seed) {
  const rng = mulberry32(seed + gridIndex * 977 + driver.id.length * 31);
  return {
    driver,
    name: driver.name,
    short: driver.short,
    paint: driver.paint,
    silhouette: driver.silhouette,
    z: -gridIndex * CONFIG.segmentLength * 6 - CONFIG.segmentLength * 2,
    totalDistance: -gridIndex * CONFIG.segmentLength * 6,
    offset: (gridIndex % 2 === 0 ? -0.42 : 0.42),
    speed: 0,
    state: AI_STATES.CRUISE,
    stateTime: 0,
    mistakeTime: 0,
    lap: 1,
    finished: false,
    finishTime: 0,
    place: gridIndex + 2,
    rngState: rng,
    skillJitter: 0.96 + rng() * 0.07,
  };
}

export function buildField(driverDefs, track, seed) {
  return driverDefs.map((d, i) => makeAiCar(d, i, track, seed));
}

function targetSpeedFor(car, race, segment) {
  const skill = car.driver.skill;
  let cornering = skill.cornering;
  if (race.track.surface === 'wet' && car.driver.wetSkillBonus) cornering += car.driver.wetSkillBonus;
  const lineSpeed = cornerSpeedFactor(segment, cornering);
  let top = CONFIG.maxSpeed * (0.9 + skill.topSpeed * 0.115) * car.skillJitter;
  top *= rubberBandFactor(car, race);
  top *= mistakeSpeedFactor(car);
  return Math.min(top, top * lineSpeed + CONFIG.maxSpeed * 0.28 * (1 - lineSpeed));
}

export function updateAiCar(car, race, dt, segments, trackLength) {
  if (car.finished) return;
  car.stateTime += dt;
  const wrappedZ = ((car.z % trackLength) + trackLength) % trackLength;
  const segIndex = Math.floor(wrappedZ / CONFIG.segmentLength) % segments.length;
  const segment = segments[segIndex];
  maybeStartMistake(car, race, dt);

  const target = targetSpeedFor(car, race, segment);
  const accel = car.speed < target ? CONFIG.accelRate * 0.92 : CONFIG.brakingRate * 0.7;
  car.speed += Math.sign(target - car.speed) * Math.min(Math.abs(target - car.speed), accel * dt);

  // State machine: attack when close behind another car, defend when the
  // player is close behind a defending driver, recover during a mistake.
  const carAhead = race.cars.find((o) => o !== car && o.totalDistance > car.totalDistance && o.totalDistance - car.totalDistance < 2600);
  const playerGap = race.position + race.lapDistance(car) - car.totalDistance;
  if (car.mistakeTime > 0) car.state = AI_STATES.RECOVER;
  else if (carAhead) car.state = AI_STATES.ATTACK;
  else if (car.driver.defendsLine && playerGap > 0 && playerGap < 2200) car.state = AI_STATES.DEFEND;
  else car.state = AI_STATES.CRUISE;

  let offset = racingLineOffset(segment, car.driver);
  if (car.state === AI_STATES.ATTACK && carAhead) offset = overtakeOffset(car, carAhead, race);
  if (car.state === AI_STATES.DEFEND) offset = defenseOffset(car, race);
  const driftBack = segment.curve * CONFIG.centrifugal * (car.speed / CONFIG.maxSpeed) * dt * 2.2;
  car.offset += (offset - car.offset) * Math.min(1, dt * 1.8) - driftBack * 0.4;
  car.offset = Math.max(-1.15, Math.min(1.15, car.offset));

  car.z += car.speed * dt;
  car.totalDistance += car.speed * dt;
  if (car.z >= trackLength) {
    car.z -= trackLength;
    car.lap += 1;
    if (car.lap > race.totalLaps) {
      car.finished = true;
      car.finishTime = race.raceTime;
    }
  }
}

export function rankField(race) {
  const entries = race.cars.map((car) => ({ car, dist: car.totalDistance, name: car.name }));
  entries.push({ car: null, dist: race.playerTotalDistance(), name: 'YOU' });
  entries.sort((a, b) => b.dist - a.dist);
  entries.forEach((e, i) => {
    if (e.car) e.car.place = i + 1;
    else race.place = i + 1;
  });
  return entries;
}
