// INES DUARTE — the rain master. Her cornering skill barely drops when
// the dock is wet, which makes Rain Dock her home race.

import { livery, STRIPE } from '../../cars/carPaint.js';

export const inesDuarte = {
  id: 'ines-duarte',
  name: 'Ines Duarte',
  short: 'DUA',
  carName: 'Duarte Tidewater',
  personality: 'rainmaster',
  tagline: 'Everyone else slows down in the wet. She does not.',
  skill: { topSpeed: 0.92, cornering: 0.91, aggression: 0.55, consistency: 0.93, mistakeRate: 0.003 },
  wetSkillBonus: 0.09,
  defendsLine: false,
  lateBraking: 0.66,
  paint: livery('#2e6fb0', '#f2ead8', STRIPE.SIDE),
  silhouette: 'tourer',
};
