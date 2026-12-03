// MILO HARGREAVES — the rookie. Quick in a straight line, timid in
// traffic: he yields early, which makes him the field's favourite overtake.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const miloHargreaves = {
  id: 'milo-hargreaves',
  name: 'Milo Hargreaves',
  short: 'HAR',
  carName: 'Hargreaves Comet Jr',
  personality: 'rookie',
  tagline: 'Fast alone, polite in a crowd.',
  skill: { topSpeed: 0.95, cornering: 0.84, aggression: 0.3, consistency: 0.85, mistakeRate: 0.009 },
  defendsLine: false,
  lateBraking: 0.45,
  paint: livery('#57d977', '#0a0f1e', STRIPE.NONE),
  silhouette: 'hatch',
};
