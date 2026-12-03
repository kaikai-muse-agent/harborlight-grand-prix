// Endless mode: the harbour at your own pace. No laps, no finish — the
// light cycles dusk to night to dawn (daynight.js), traffic cruises, and
// the run ends when you pause and leave. A showcase for the world itself.

import { state } from '../state.js';
import { endlessLightingAt } from '../daynight.js';

export function setupEndless() {
  state.mode = 'endless';
  return { laps: 99, endless: true };
}

export function endlessLighting(race) {
  return endlessLightingAt(race.raceTime);
}
