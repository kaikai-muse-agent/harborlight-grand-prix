// HARBORLIGHT GRAND PRIX — game entry point. Owns the canvas, the frame
// loop and the screen dispatch. Every screen draws and updates through
// its own module; this file only routes, and runs the race lifecycle
// (setup, countdown, racing, results) through raceEngine.js.

import { CONFIG } from './config.js';
import { state, gotoScreen } from './state.js';
import { loadGame, saveGame } from './save.js';
import { initInput, isDown, wasPressed, endFrameInput, consumeClick, steeringAxis } from './input.js';
import { makeFeel, updateFeel } from './feel.js';
import { makeParticles, updateParticles, emitDriftSmoke, emitNitroFlame, emitSpray } from './particles.js';
import { makeSkidmarks, stampSkid } from './skidmarks.js';
import { makeCamera, updateCamera } from './camera.js';
import { makeWeather, updateWeather } from './weather.js';
import { setupRace, updateRace, fireNitroFromInput } from './raceEngine.js';
import { findSegment } from './tracks/trackBuilder.js';
import { briefTrack } from './screens/raceBrief.js';
import { carById, cupById } from './registries.js';
import { awardRace, cupFinished, currentCupRace, cupChampion } from './modes/championship.js';
import { setupTimeTrial, timeTrialVerdict } from './modes/timeTrial.js';
import { setupEndless } from './modes/endless.js';
import { setupRivalDuel, duelVerdict } from './modes/rivalDuel.js';
import { setupShowcase } from './modes/showcase.js';
import { autopilotInput } from './shots/autopilot.js';
import { parseShotParams, stageShot } from './shots/shotDirector.js';
import { checkRaceAchievements } from './achievements.js';
import { unlock } from './achievements.js';
import { startEngine, updateEngine, stopEngine } from './audio/engineSound.js';
import { startMusic, stopMusic } from './audio/music.js';
import { startCrowd, updateCrowd, stopCrowd } from './audio/crowdAmbience.js';

import { drawTitle, updateTitle } from './screens/title.js';
import { drawGarage, updateGarage } from './screens/garage.js';
import { drawTrackSelect, updateTrackSelect } from './screens/trackSelect.js';
import { drawCarSelect, updateCarSelect } from './screens/carSelect.js';
import { drawRaceBrief, updateRaceBrief } from './screens/raceBrief.js';
import { renderRace } from './screens/race.js';
import { drawResults, updateResults, buildResults } from './screens/results.js';
import { drawStandings, updateStandings } from './screens/standings.js';
import { drawSettings, updateSettings } from './screens/settings.js';
import { drawPause, updatePause } from './screens/pause.js';
import { drawRecords, updateRecords } from './screens/records.js';
import { drawHowto, updateHowto } from './screens/howto.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const W = CONFIG.WIDTH;
const H = CONFIG.HEIGHT;

const fx = {
  feel: makeFeel(),
  particles: makeParticles(),
  skids: makeSkidmarks(),
  camera: makeCamera(),
  weather: makeWeather('clear'),
  lastPlayerPose: null,
};

let lastTime = performance.now();
let raceExtras = null;
let paused = false;

loadGame();
initInput(canvas);

const shotParams = parseShotParams();
if (shotParams.seed) state.seed = shotParams.seed;
if (shotParams.god) {
  state.credits = 99999;
}
const staged = stageShot(shotParams.shot);
if (staged && state.screen === 'race') {
  fx.weather = makeWeather(state.race.track.weather);
}

function currentInput() {
  return {
    steer: steeringAxis(),
    up: isDown('up'),
    down: isDown('down'),
    drift: isDown('drift'),
    nitroPressed: wasPressed('nitro'),
    upPressed: wasPressed('up'),
    downPressed: wasPressed('down'),
    leftPressed: wasPressed('left'),
    rightPressed: wasPressed('right'),
    confirmPressed: wasPressed('confirm'),
    backPressed: wasPressed('pause'),
    pausePressed: wasPressed('pause'),
    carPressed: wasPressed('car'),
    restartPressed: wasPressed('restart'),
    numberPressed: numberKeyPressed(),
    click: consumeClick(),
    listX: 0,
    listY: 0,
  };
}

let lastNumber = 0;
function numberKeyPressed() {
  return lastNumber;
}
window.addEventListener('keydown', (ev) => {
  if (ev.code.startsWith('Digit')) lastNumber = parseInt(ev.code.slice(5), 10);
});

function startRace() {
  const track = briefTrack();
  let opts = {};
  if (state.mode === 'timeTrial') opts = setupTimeTrial(track);
  else if (state.mode === 'endless') opts = setupEndless();
  else if (state.mode === 'rivalDuel') opts = setupRivalDuel();
  else if (state.mode === 'showcase') opts = setupShowcase();
  else if (state.mode === 'championship') {
    const next = currentCupRace();
    if (next) opts = { laps: next.laps };
  }
  const race = setupRace(track, carById(state.carId), opts);
  fx.skids = makeSkidmarks();
  fx.particles = makeParticles();
  fx.camera = makeCamera();
  fx.weather = makeWeather(track.weather);
  raceExtras = null;
  paused = false;
  gotoScreen('race');
  startEngine();
  startCrowd();
  stopMusic();
}

function finishRaceFlow() {
  const race = state.race;
  const rows = buildResults(race);
  const unlocked = checkRaceAchievements(race, { place: race.place });
  if (race.lastLapClean) {
    const def = unlock('clean-lap');
    if (def) unlocked.push(def);
  }
  let verdict = '';
  if (state.mode === 'timeTrial') verdict = timeTrialVerdict(race);
  if (state.mode === 'rivalDuel') {
    verdict = duelVerdict(race);
    if (race.place === 1) state.credits += 600;
  }
  if (state.mode === 'championship') {
    awardRace(rows);
    if (cupFinished() && cupChampion()?.[0] === 'YOU') {
      const def = unlock('cup-winner');
      if (def) unlocked.push(def);
      state.credits += cupById(state.cupId).prize;
    }
  }
  raceExtras = { unlocked, verdict };
  saveGame();
  gotoScreen('results');
  stopEngine();
  stopCrowd();
  startMusic();
}

function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(CONFIG.maxFrameDt, (now - lastTime) / 1000);
  lastTime = now;
  if (shotParams.freeze && staged) dt = 0;
  state.time += dt;
  const input = currentInput();
  const t = state.time;

  switch (state.screen) {
    case 'title': drawTitle(ctx, W, H, t); updateTitle(input); break;
    case 'garage': drawGarage(ctx, W, H, t); updateGarage(input); break;
    case 'trackSelect': drawTrackSelect(ctx, W, H, t); updateTrackSelect(input); break;
    case 'carSelect': drawCarSelect(ctx, W, H, t); updateCarSelect(input); break;
    case 'raceBrief': drawRaceBrief(ctx, W, H, t); updateRaceBrief(input, startRace); break;
    case 'settings': drawSettings(ctx, W, H, t); updateSettings(input); break;
    case 'records': drawRecords(ctx, W, H, t); updateRecords(input); break;
    case 'howto': drawHowto(ctx, W, H, t); updateHowto(input); break;
    case 'standings': drawStandings(ctx, W, H, t); updateStandings(input); break;
    case 'results':
      if (state.race) drawResults(ctx, W, H, state.race, raceExtras);
      updateResults(input, () => {
        if (state.mode === 'championship') gotoScreen(cupFinished() ? 'standings' : 'standings');
        else gotoScreen('title');
      });
      break;
    case 'race': {
      const race = state.race;
      if (!race) { gotoScreen('title'); break; }
      if (input.pausePressed && race.started && !race.finished) {
        paused = !paused;
        state.menuIndex = 0;
      }
      if (paused) {
        renderRace(ctx, W, H, race, fx, t);
        drawPause(ctx, W, H);
        updatePause(input, {
          resume: () => { paused = false; },
          restart: () => { startRace(); },
          quit: () => { paused = false; stopEngine(); stopCrowd(); startMusic(); gotoScreen('title'); },
        });
        break;
      }
      let driving = shotParams.shot ? autopilotInput(race) : input;
      if (shotParams.shot === 'drift') {
        // Hold the drift key down while the autopilot steers the racing
        // line: the car stays on the road and the game's own physics
        // produces the slide, the smoke and the charge.
        driving = { ...autopilotInput(race), drift: true };
      }
      if (!shotParams.shot) fireNitroFromInput(race, fx.feel, input);
      else if (driving.nitroPressed) fireNitroFromInput(race, fx.feel, { nitroPressed: true });
      if (fx.feel.hitStop <= 0) updateRace(race, fx.feel, driving, dt);
      updateFeel(fx.feel, race, dt);
      updateCamera(fx.camera, race, dt);
      updateParticles(fx.particles, dt);
      updateWeather(fx.weather, dt, W, H);
      updateEngine(race, driving.up ? 1 : 0);
      updateCrowd(race);
      const seg = findSegment(race.segments, race.position);
      const pose = fx.lastPlayerPose ?? { x: W / 2, y: H * 0.845, w: 272 };
      const exhaustY = pose.y + pose.w * 0.17;
      if (race.drifting) {
        stampSkid(fx.skids, seg.index, race.playerX, 1);
        emitDriftSmoke(fx.particles, pose.x - pose.w * 0.2, exhaustY, 0.8, dt, true);
        emitDriftSmoke(fx.particles, pose.x + pose.w * 0.2, exhaustY, 0.8, dt, true);
      }
      if (race.nitroActive) {
        emitNitroFlame(fx.particles, pose.x - pose.w * 0.13, exhaustY, 0.75);
        emitNitroFlame(fx.particles, pose.x + pose.w * 0.13, exhaustY, 0.75);
      }
      if (race.track.weather === 'rain' && race.speed > race.maxSpeed * 0.4) {
        emitSpray(fx.particles, pose.x, exhaustY, 1);
      }
      renderRace(ctx, W, H, race, fx, t);
      if (race.finished && input.confirmPressed) finishRaceFlow();
      break;
    }
    default:
      gotoScreen('title');
  }
  lastNumber = 0;
  endFrameInput();
}

startMusic();
requestAnimationFrame(frame);
