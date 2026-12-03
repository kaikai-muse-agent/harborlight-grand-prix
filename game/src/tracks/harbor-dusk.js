// HARBOR DUSK — the signature circuit: a dusk lap around the working
// harbour, past the crane row and the lighthouse point. The cover track.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const harborDusk = {
  id: 'harbor-dusk',
  name: 'Harbor Dusk',
  tagline: 'The home circuit: cranes, containers and one long lighthouse bend.',
  laps: 3,
  surface: 'asphalt',
  ground: 'grass',
  lighting: 'dusk',
  weather: 'clear',
  fog: 0.12,
  skyline: 'harbor',
  sections: [
    straight(LENGTH.LONG),
    bend(LENGTH.MEDIUM, CURVE.EASY, HILL.LOW),
    straight(LENGTH.SHORT),
    bend(LENGTH.MEDIUM, -CURVE.MEDIUM),
    section(LENGTH.MEDIUM, LENGTH.LONG, LENGTH.MEDIUM, CURVE.MEDIUM, HILL.MEDIUM),
    straight(LENGTH.SHORT, HILL.LOW),
    bend(LENGTH.LONG, -CURVE.EASY),
    bend(LENGTH.MEDIUM, CURVE.HARD),
    straight(LENGTH.MEDIUM),
    bend(LENGTH.LONG, -CURVE.MEDIUM, HILL.LOW),
    bend(LENGTH.MEDIUM, CURVE.EASY),
    straight(LENGTH.LONG),
  ],
  scenery: [
    sceneryBand(SCENERY.LAMP, 6, 1.1),
    sceneryBand(SCENERY.CONTAINER, 14, 2.2),
    sceneryBand(SCENERY.CRANE, 45, 3.4),
    sceneryBand(SCENERY.BUOY, 20, 2.8),
  ],
  props: [
    { kind: SCENERY.LIGHTHOUSE, at: 0.52, offset: -4.2, scale: 2.4 },
    { kind: SCENERY.SIGN, at: 0.05, offset: 1.6, scale: 1 },
  ],
};
