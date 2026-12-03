// ODILE FENN — the metronome. Not the fastest over one lap, but her
// consistency is the best in the field: she wins races other people lose.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const odileFenn = {
  id: 'odile-fenn',
  name: 'Odile Fenn',
  short: 'FEN',
  carName: 'Fenn Gullwing',
  personality: 'metronome',
  tagline: 'Same lap, every lap. Waits for your mistake.',
  skill: { topSpeed: 0.93, cornering: 0.9, aggression: 0.45, consistency: 0.99, mistakeRate: 0.001 },
  defendsLine: false,
  lateBraking: 0.6,
  paint: livery('#e8e4da', '#3d5a80', STRIPE.ROOF),
  silhouette: 'tourer',
};
