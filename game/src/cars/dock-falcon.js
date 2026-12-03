// DOCK FALCON — a lighter, sharper coupe. Quicker steering and a stronger
// drift charge, paid for with a tyre that lets go earlier on wet docks.

import { livery, STRIPE } from './carPaint.js';

export const dockFalcon = {
  id: 'dock-falcon',
  name: 'Dock Falcon',
  maker: 'Falcon Yard',
  tagline: 'Light and sharp. Charges nitro fast, forgives nothing.',
  price: 1800,
  topSpeed: 12300,
  accel: 3250,
  braking: 9800,
  grip: 0.94,
  driftFactor: 1.25,
  nitroCapacity: 1.0,
  weight: 0.92,
  paint: livery('#1f8a8c', '#f5a524', STRIPE.SIDE),
  silhouette: 'coupe',
};
