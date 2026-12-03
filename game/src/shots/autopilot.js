// Autopilot: drives the player's car well enough to stage screenshots
// and run the title-screen attract mode. It steers toward the racing
// line, brakes for corners using the same cornerSpeedFactor the AI uses,
// drifts on the show corners and fires nitro on the straights.

import { CONFIG } from '../config.js';
import { findSegment } from '../tracks/trackBuilder.js';
import { racingLineOffset, cornerSpeedFactor } from '../physics/raceLine.js';

export function autopilotInput(race, lookAheadSegs = 26) {
  const segIndex = Math.floor(race.position / CONFIG.segmentLength);
  const segment = race.segments[segIndex % race.segments.length];
  let worstCurve = 0;
  let worstSeg = segment;
  for (let i = 0; i < lookAheadSegs; i++) {
    const s = race.segments[(segIndex + i) % race.segments.length];
    if (Math.abs(s.curve) > Math.abs(worstCurve)) { worstCurve = s.curve; worstSeg = s; }
  }
  const targetSpeed = race.maxSpeed * (0.3 + cornerSpeedFactor(worstSeg, 0.93) * 0.72);
  const line = racingLineOffset(segment, null);
  const steerError = line - race.playerX + segment.curve * 0.06;
  const steer = Math.max(-1, Math.min(1, steerError * 2.4));
  const drifting = Math.abs(segment.curve) >= 5 && race.speed > race.maxSpeed * 0.45;
  return {
    steer,
    up: race.speed < targetSpeed,
    down: race.speed > targetSpeed * 1.12,
    drift: drifting,
    nitroPressed: Math.abs(segment.curve) < 0.5 && race.nitro > 0.4 && race.speed > race.maxSpeed * 0.6,
  };
}

export function stageCarAt(race, fraction, playerX, speedFrac) {
  race.position = race.trackLength * fraction;
  race.playerX = playerX;
  race.speed = race.maxSpeed * speedFrac;
  race.started = true;
  race.countdown = 0;
  void findSegment;
}
