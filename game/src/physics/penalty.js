// Off-road and shortcut bookkeeping. Leaving the road is its own penalty
// (offRoadDecel in config), so this module only tracks how a lap was run:
// a lap finished without leaving the asphalt earns the No Scrape
// achievement check, and off-road time is shown on the results screen.

export function makePenaltyTracker() {
  return { offRoadTime: 0, offRoadThisLap: false, cuts: 0 };
}

export function updatePenalty(tracker, race, dt) {
  const off = Math.abs(race.playerX) > 1;
  if (off) {
    tracker.offRoadTime += dt;
    tracker.offRoadThisLap = true;
  }
  return off;
}

export function closeLapPenalty(tracker) {
  const clean = !tracker.offRoadThisLap;
  tracker.offRoadThisLap = false;
  return clean;
}
