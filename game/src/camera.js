// Camera: an elastic chase camera. It lags behind the car's lateral
// position with a spring, leans outward in bends, rises slightly with
// speed and widens its field of view under nitro (the fovKick the nitro
// system fires). A rigid camera is the amateur tell this file exists to
// avoid.

import { CONFIG } from './config.js';

export function makeCamera() {
  return { x: 0, heightScale: 1, fovKick: 0, lookAhead: 0 };
}

export function updateCamera(cam, race, dt) {
  const targetX = race.playerX * 0.82;
  cam.x += (targetX - cam.x) * Math.min(1, dt * 5.2);
  const speedT = race.speed / race.maxSpeed;
  cam.heightScale = 1 + speedT * 0.12;
  cam.fovKick += ((race.nitroActive ? 1 : 0) - cam.fovKick) * Math.min(1, dt * 3.4);
  race.fovKick = Math.max(0, (race.fovKick ?? 0) - dt * 1.8);
  const seg = race.segments[Math.floor(race.position / CONFIG.segmentLength) % race.segments.length];
  cam.lookAhead += ((seg ? seg.curve : 0) * 0.14 - cam.lookAhead) * Math.min(1, dt * 2.2);
  return cam;
}

export function cameraHeight(cam) {
  return CONFIG.cameraHeight * cam.heightScale;
}

export function cameraFovKick(cam, race) {
  return Math.max(cam.fovKick, race.fovKick ?? 0);
}
