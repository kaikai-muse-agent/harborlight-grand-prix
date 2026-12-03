// CRANE YARD — a tight technical lap threaded between container stacks
// and crane legs. Hairpins reward braking early more than anywhere else.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const craneYard = {
  id: 'crane-yard',
  name: 'Crane Yard',
  tagline: 'Hairpins between the container stacks. Patience is pace.',
  laps: 4,
  surface: 'asphalt',
  ground: 'apron',
  lighting: 'dusk',
  weather: 'clear',
  fog: 0.1,
  skyline: 'yard',
  sections: [
    straight(LENGTH.SHORT),
    bend(LENGTH.SHORT, CURVE.HAIRPIN),
    straight(LENGTH.SHORT),
    bend(LENGTH.SHORT, -CURVE.HARD),
    bend(LENGTH.SHORT, CURVE.MEDIUM),
    straight(LENGTH.MEDIUM),
    bend(LENGTH.SHORT, -CURVE.HAIRPIN, HILL.LOW),
    section(LENGTH.SHORT, LENGTH.SHORT, LENGTH.SHORT, CURVE.HARD, HILL.NONE),
    straight(LENGTH.SHORT),
    bend(LENGTH.SHORT, -CURVE.MEDIUM),
    bend(LENGTH.MEDIUM, CURVE.EASY),
    straight(LENGTH.MEDIUM),
  ],
  scenery: [
    sceneryBand(SCENERY.CONTAINER, 7, 1.7),
    sceneryBand(SCENERY.CRANE, 30, 2.9),
    sceneryBand(SCENERY.LAMP, 8, 1.1),
    sceneryBand(SCENERY.BARRIER, 12, 1.35),
  ],
  props: [
    { kind: SCENERY.SIGN, at: 0.47, offset: -1.7, scale: 1 },
  ],
};
