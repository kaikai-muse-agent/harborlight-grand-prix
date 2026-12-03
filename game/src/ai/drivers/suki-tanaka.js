// SUKI TANAKA — the drifter. Holds slides nobody else attempts, charges
// nitro faster than the field and spends it on corner exits.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const sukiTanaka = {
  id: 'suki-tanaka',
  name: 'Suki Tanaka',
  short: 'TAN',
  carName: 'Tanaka Slipstream',
  personality: 'drifter',
  tagline: 'Sideways is a line choice, not an accident.',
  skill: { topSpeed: 0.94, cornering: 0.93, aggression: 0.7, consistency: 0.88, mistakeRate: 0.007 },
  defendsLine: false,
  lateBraking: 0.7,
  paint: livery('#c95fa0', '#f2ead8', STRIPE.CENTRE),
  silhouette: 'coupe',
};
