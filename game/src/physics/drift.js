// Drifting: holding the drift key with steering applied drops the lateral
// grip (grip.js), swings the car's visual angle and starts the payoff
// loop — charge nitro while the slide is clean, lose the charge if the
// car straightens out pointing the wrong way or leaves the road.

import { CONFIG } from '../config.js';
import { isOffRoad } from './grip.js';

export function updateDrift(race, input, dt) {
  const wantDrift = input.drift && Math.abs(input.steer) > 0.1 && race.speed > race.maxSpeed * 0.32;
  if (wantDrift && !race.drifting) {
    race.drifting = true;
    race.driftAngle = input.steer * 0.42;
  }
  if (race.drifting) {
    race.driftTime += dt;
    race.driftAngle += (input.steer * 0.48 - race.driftAngle) * Math.min(1, dt * 7);
    const clean = !isOffRoad(race);
    if (clean) {
      race.driftCharge = Math.min(1, race.driftCharge + dt * CONFIG.driftChargeRate * race.car.driftFactor);
    }
    if (!input.drift || race.speed < race.maxSpeed * 0.2) {
      race.drifting = false;
      // Release: bank the charge into the nitro tank (physics/nitro.js
      // reads driftCharge through bankDriftCharge).
      race.driftSettled = true;
    }
  } else {
    race.driftAngle *= Math.max(0, 1 - dt * 9);
  }
  return race.drifting;
}

export function driftStage(race) {
  // Two-stage mini-turbo read-out for the HUD: blue spark, then orange.
  if (!race.drifting) return 0;
  if (race.driftCharge > 0.66) return 2;
  if (race.driftCharge > 0.33) return 1;
  return 0;
}
