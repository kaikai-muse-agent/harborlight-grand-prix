// PAVEL OSTROV — the top-speed merchant. The fastest car on the straights
// and the slowest through the maze; track shape decides his whole race.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const pavelOstrov = {
  id: 'pavel-ostrov',
  name: 'Pavel Ostrov',
  short: 'OST',
  carName: 'Ostrov Longbow',
  personality: 'speedmerchant',
  tagline: 'A rocket with a steering wheel attached.',
  skill: { topSpeed: 1.0, cornering: 0.8, aggression: 0.6, consistency: 0.9, mistakeRate: 0.006 },
  defendsLine: true,
  lateBraking: 0.58,
  paint: livery('#7a4fa3', '#f5a524', STRIPE.CHEVRON),
  silhouette: 'tourer',
};
