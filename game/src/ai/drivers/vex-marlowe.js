// VEX MARLOWE — the named rival. The fastest driver in the harbour and
// the one with a memory: Vex brakes later than anyone, defends the inside
// line when the player closes, and is the benchmark of the rivalDuel mode.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const vexMarlowe = {
  id: 'vex-marlowe',
  name: 'Vex Marlowe',
  short: 'VEX',
  carName: 'Marlowe Nightjar',
  personality: 'rival',
  tagline: 'Brakes last, defends hard, never waves you through.',
  skill: { topSpeed: 0.99, cornering: 0.96, aggression: 0.9, consistency: 0.94, mistakeRate: 0.004 },
  defendsLine: true,
  lateBraking: 0.92,
  paint: livery('#14181f', '#ff5d5d', STRIPE.CHEVRON, '#ffb3b3'),
  silhouette: 'coupe',
};
