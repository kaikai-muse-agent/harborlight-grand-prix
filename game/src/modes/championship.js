// Championship mode: a cup of races against the full named field.
// Finishing positions pay cup points and credits; the standings screen
// tracks the table between races and the cup ends with a champion.

import { state } from '../state.js';
import { cupById } from '../registries.js';
import { saveGame } from '../save.js';

export function startCup(cupId) {
  const cup = cupById(cupId);
  state.cupId = cup.id;
  state.cupRaceIndex = 0;
  state.cupPoints = {};
  state.mode = 'championship';
  return cup;
}

export function currentCupRace() {
  const cup = cupById(state.cupId);
  return cup.races[state.cupRaceIndex] ?? null;
}

export function awardRace(results) {
  const cup = cupById(state.cupId);
  for (const r of results) {
    const pts = cup.points[r.place - 1] ?? 0;
    const id = r.driverId ?? 'YOU';
    state.cupPoints[id] = (state.cupPoints[id] ?? 0) + pts;
    if (r.driverId === null) {
      state.credits += Math.max(60, 340 - r.place * 34);
    }
  }
  state.cupRaceIndex += 1;
  saveGame();
  return cup;
}

export function cupFinished() {
  const cup = cupById(state.cupId);
  return state.cupRaceIndex >= cup.races.length;
}

export function cupChampion() {
  const table = Object.entries(state.cupPoints).sort((a, b) => b[1] - a[1]);
  return table[0] ?? null;
}

export function standingsTable(driverDefs) {
  const rows = driverDefs.map((d) => ({ id: d.id, name: d.name, points: state.cupPoints[d.id] ?? 0, me: false }));
  rows.push({ id: 'YOU', name: 'You', points: state.cupPoints.YOU ?? 0, me: true });
  rows.sort((a, b) => b.points - a.points);
  return rows;
}
