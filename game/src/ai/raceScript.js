// Race script beats for championship mode: pre-planned moments that give
// a race a story — Vex challenges on lap two, a crane-yard pile-up scare,
// a final-lap charge. Beats only nudge AI state (a mistake roll, an attack
// commitment); they never move a car or change a speed directly.

export const RACE_BEATS = [
  { lap: 2, driverId: 'vex-marlowe', kind: 'attack', text: 'VEX IS LOOKING FOR A WAY PAST' },
  { lap: 2, driverId: 'suki-tanaka', kind: 'attack', text: 'TANAKA SENDS IT SIDEWAYS' },
  { lap: 3, driverId: 'bram-kessler', kind: 'mistake', text: 'KESSLER RUNS WIDE AT THE CRANES' },
  { lap: 3, driverId: 'pavel-ostrov', kind: 'attack', text: 'OSTROV UNLEASHES THE LONGBOW' },
];

export function beatsForLap(lap, trackId) {
  return RACE_BEATS.filter((b) => b.lap === lap && (trackId !== 'crane-yard' || b.driverId !== 'pavel-ostrov'));
}

export function applyBeat(beat, race) {
  const car = race.cars.find((c) => c.driver.id === beat.driverId);
  if (!car || car.finished) return null;
  if (beat.kind === 'mistake') car.mistakeTime = Math.max(car.mistakeTime, 1.1);
  if (beat.kind === 'attack') car.stateTime = 0;
  return beat.text;
}
