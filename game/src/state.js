// The single game-state object. Every module imports this one `state`;
// nothing keeps a private copy of progress, settings or race data.

import { CONFIG } from './config.js';

export const SCREENS = [
  'title', 'carSelect', 'garage', 'trackSelect', 'raceBrief',
  'race', 'pause', 'results', 'standings', 'settings', 'records', 'howto',
];

export const state = {
  screen: 'title',
  prevScreen: 'title',
  mode: 'championship', // championship | timeTrial | endless | rivalDuel | showcase
  seed: 20261203,
  carId: 'harbor-comet',
  trackId: 'harbor-dusk',
  cupId: 'harborlight-cup',
  cupStandings: [],
  cupRaceIndex: 0,
  cupPoints: {},
  upgrades: { engine: 0, tires: 0, nitro: 0, body: 0 },
  credits: 2500,
  settings: { music: 0.7, sfx: 0.8, difficulty: 'normal', assists: true },
  records: {},       // trackId -> { best, laps: [ms], sectors: [ms] }
  achievements: {},  // id -> true
  menuIndex: 0,
  garageTab: 'engine',
  time: 0,
  race: null,
};

export function resetRace(track, car, drivers) {
  state.race = {
    track,
    car,
    segments: [],
    trackLength: 0,
    position: 0,
    playerX: 0,
    speed: 0,
    maxSpeed: CONFIG.maxSpeed,
    accel: CONFIG.accelRate,
    braking: CONFIG.brakingRate,
    decel: CONFIG.decelRate,
    offRoadDecel: CONFIG.offRoadDecel,
    offRoadLimit: CONFIG.offRoadLimit,
    lap: 1,
    totalLaps: track.laps ?? CONFIG.defaultLaps,
    raceTime: 0,
    currentLapTime: 0,
    lastLapTime: 0,
    bestLapTime: 0,
    lapTimes: [],
    sectorIndex: 0,
    sectorStart: 0,
    sectorTimes: [],
    bestSectors: [],
    nitro: 0.66,
    nitroActive: false,
    drifting: false,
    driftCharge: 0,
    driftAngle: 0,
    driftTime: 0,
    slipstreaming: false,
    place: 3,
    cars: drivers,
    countdown: 3.999,
    started: false,
    finished: false,
    finishTime: 0,
    results: [],
    cameraShake: 0,
    fovKick: 0,
    message: '',
    messageTime: 0,
  };
  return state.race;
}

export function gotoScreen(name) {
  state.prevScreen = state.screen;
  state.screen = name;
  state.menuIndex = 0;
}
