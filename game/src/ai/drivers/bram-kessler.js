// BRAM KESSLER — the crane-yard brawler. Huge pace on technical tracks,
// wild on fast ones; his mistake script fires most in the Crane Yard.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const bramKessler = {
  id: 'bram-kessler',
  name: 'Bram Kessler',
  short: 'KES',
  carName: 'Kessler Yarddog',
  personality: 'brawler',
  tagline: 'Hairpin hero, straight-line gambler.',
  skill: { topSpeed: 0.9, cornering: 0.97, aggression: 0.8, consistency: 0.82, mistakeRate: 0.011 },
  defendsLine: true,
  lateBraking: 0.78,
  paint: livery('#e8930c', '#14181f', STRIPE.SIDE),
  silhouette: 'hatch',
};
