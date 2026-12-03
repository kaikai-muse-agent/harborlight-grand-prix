// HARBOR NIGHT — the same harbour after dark: lamp pools, lit windows and
// a faster, meaner second half under the container gantries.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const harborNight = {
  id: 'harbor-night',
  name: 'Harbor Night',
  tagline: 'Lamp pools and gantry shadows. Brake markers hide here.',
  laps: 3,
  surface: 'asphalt',
  ground: 'apron',
  lighting: 'night',
  weather: 'clear',
  fog: 0.22,
  skyline: 'harbor',
  sections: [
    straight(LENGTH.MEDIUM),
    bend(LENGTH.MEDIUM, CURVE.MEDIUM),
    bend(LENGTH.SHORT, -CURVE.HARD),
    straight(LENGTH.LONG, HILL.LOW),
    section(LENGTH.MEDIUM, LENGTH.MEDIUM, LENGTH.MEDIUM, -CURVE.MEDIUM, HILL.MEDIUM),
    bend(LENGTH.LONG, CURVE.EASY),
    straight(LENGTH.SHORT),
    bend(LENGTH.MEDIUM, -CURVE.HARD),
    bend(LENGTH.MEDIUM, CURVE.MEDIUM),
    straight(LENGTH.LONG),
    bend(LENGTH.MEDIUM, -CURVE.EASY, HILL.LOW),
    straight(LENGTH.MEDIUM),
  ],
  scenery: [
    sceneryBand(SCENERY.LAMP, 5, 1.05),
    sceneryBand(SCENERY.WAREHOUSE, 26, 2.6),
    sceneryBand(SCENERY.CONTAINER, 11, 2.1),
    sceneryBand(SCENERY.MAST, 30, 3.0),
  ],
  props: [
    { kind: SCENERY.LIGHTHOUSE, at: 0.81, offset: 4.4, scale: 2.4 },
  ],
};
