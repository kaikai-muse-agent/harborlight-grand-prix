// Time trial: no field, no traffic — three laps against the clock and
// your own ghost (physics/ghost.js replays your best recorded lap). The
// mode the records screen is built from.

import { state } from '../state.js';
import { bestLapFor } from '../records.js';

export function setupTimeTrial(trackDef) {
  state.mode = 'timeTrial';
  return { laps: 3, drivers: [], ghostFromRecord: bestLapFor(trackDef.id) };
}

export function timeTrialVerdict(race) {
  const best = bestLapFor(race.track.id);
  if (!race.bestLapTime) return 'No clean lap recorded.';
  if (best && race.bestLapTime >= best) return `Best today ${race.bestLapTime.toFixed(2)}s — the record stands.`;
  return `New track record: ${race.bestLapTime.toFixed(2)}s.`;
}
