// Rival duel: a one-on-one with Vex Marlowe over three laps of Harbor
// Dusk. Beating Vex here unlocks the Harbour Settled achievement and the
// biggest single credit prize outside a cup.

import { state } from '../state.js';
import { driverById } from '../registries.js';

export function setupRivalDuel() {
  state.mode = 'rivalDuel';
  const vex = driverById('vex-marlowe');
  return { laps: 3, drivers: [vex], prize: 600 };
}

export function duelVerdict(race) {
  const vex = race.cars[0];
  if (!vex) return '';
  return race.place < vex.place
    ? 'You beat Vex Marlowe. The harbour talks about this one.'
    : 'Vex keeps the harbour — this time.';
}
