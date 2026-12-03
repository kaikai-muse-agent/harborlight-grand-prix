// Showcase mode: the autopilot (shots/autopilot.js) drives the car while
// the camera watches — the attract mode behind the title screen and the
// same driver the screenshot director uses to stage its moments.

import { state } from '../state.js';

export function setupShowcase() {
  state.mode = 'showcase';
  return { laps: 99, showcase: true };
}

export function showcaseTrackCycle(elapsed) {
  const ids = ['harbor-dusk', 'harbor-night', 'rain-dock', 'fog-lighthouse'];
  return ids[Math.floor(elapsed / 45) % ids.length];
}
