// Best-lap ghost: while a time trial or championship race runs, the
// player's own best lap on this track is replayed from samples recorded
// at 50 ms intervals (position and lateral offset). The ghost is a
// translucent car on the same road — beat yourself, visibly.

const SAMPLE_MS = 50;

export function makeGhostRecorder() {
  return { samples: [], elapsed: 0 };
}

export function recordGhost(recorder, race, dt) {
  recorder.elapsed += dt * 1000;
  if (recorder.elapsed >= SAMPLE_MS) {
    recorder.elapsed = 0;
    recorder.samples.push({ z: race.position, x: race.playerX, s: race.speed });
  }
}

export function makeGhostPlayer(samples) {
  return { samples, index: 0, elapsed: 0 };
}

export function ghostPoseAt(player, raceTimeInLap) {
  if (!player || player.samples.length === 0) return null;
  const idx = Math.min(player.samples.length - 1, Math.floor((raceTimeInLap * 1000) / SAMPLE_MS));
  return player.samples[idx];
}

export function ghostDelta(player, race) {
  const pose = ghostPoseAt(player, race.currentLapTime);
  if (!pose) return 0;
  return race.position - pose.z;
}
