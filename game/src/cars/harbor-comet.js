// HARBOR COMET — the player's first car: a balanced harbour hatch with a
// forgiving tyre and the widest drift window of the three.

import { livery, STRIPE } from './carPaint.js';

export const harborComet = {
  id: 'harbor-comet',
  name: 'Harbor Comet',
  maker: 'Comet Works',
  tagline: 'Balanced, forgiving, quick enough to embarrass a rival.',
  price: 0,
  topSpeed: 12000,
  accel: 3000,
  braking: 9500,
  grip: 1.0,
  driftFactor: 1.0,
  nitroCapacity: 1.0,
  weight: 1.0,
  paint: livery('#e2483d', '#f2ead8', STRIPE.CENTRE),
  silhouette: 'hatch',
};
