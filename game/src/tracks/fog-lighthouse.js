// FOG LIGHTHOUSE — a dawn run out to the lighthouse point in thick sea
// fog. The beam sweeps the road; draw distance shrinks and the minimap
// earns its place on the HUD.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const fogLighthouse = {
  id: 'fog-lighthouse',
  name: 'Fog Lighthouse',
  tagline: 'Sea fog, a sweeping beam and corners that arrive late.',
  laps: 3,
  surface: 'asphalt',
  ground: 'grass',
  lighting: 'dawn',
  weather: 'fog',
  fog: 0.55,
  skyline: 'point',
  sections: [
    straight(LENGTH.LONG),
    bend(LENGTH.LONG, CURVE.EASY, HILL.LOW),
    bend(LENGTH.MEDIUM, -CURVE.MEDIUM),
    straight(LENGTH.SHORT, HILL.MEDIUM),
    section(LENGTH.MEDIUM, LENGTH.LONG, LENGTH.MEDIUM, CURVE.MEDIUM, HILL.LOW),
    bend(LENGTH.MEDIUM, -CURVE.HARD),
    straight(LENGTH.MEDIUM),
    bend(LENGTH.LONG, CURVE.EASY),
    bend(LENGTH.MEDIUM, -CURVE.EASY, HILL.LOW),
    straight(LENGTH.LONG),
  ],
  scenery: [
    sceneryBand(SCENERY.LAMP, 9, 1.1),
    sceneryBand(SCENERY.BUOY, 13, 2.4),
    sceneryBand(SCENERY.MAST, 24, 2.8),
    sceneryBand(SCENERY.PALM, 18, 2.0),
  ],
  props: [
    { kind: SCENERY.LIGHTHOUSE, at: 0.30, offset: -3.8, scale: 2.8 },
    { kind: SCENERY.LIGHTHOUSE, at: 0.86, offset: 4.0, scale: 2.2 },
  ],
};
