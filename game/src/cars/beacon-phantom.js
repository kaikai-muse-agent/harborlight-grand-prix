// BEACON PHANTOM — the top-shelf grand tourer: the highest top speed and
// the biggest nitro tank, with a heavier body that leans in long bends.

import { livery, STRIPE } from './carPaint.js';

export const beaconPhantom = {
  id: 'beacon-phantom',
  name: 'Beacon Phantom',
  maker: 'Beacon Coachworks',
  tagline: 'The fastest thing on the quay, if you brake early enough.',
  price: 4200,
  topSpeed: 12900,
  accel: 3150,
  braking: 10200,
  grip: 1.03,
  driftFactor: 0.9,
  nitroCapacity: 1.3,
  weight: 1.08,
  paint: livery('#3a4a9e', '#9db2cc', STRIPE.ROOF),
  silhouette: 'tourer',
};
