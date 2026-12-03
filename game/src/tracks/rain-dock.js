// RAIN DOCK — a storm lap on the wet quay. Standing water drops the tyre
// grip (palette wet surface, tireModel wet coefficient) and the rain
// weather system streaks the camera.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const rainDock = {
  id: 'rain-dock',
  name: 'Rain Dock',
  tagline: 'Standing water, polished concrete and half the grip.',
  laps: 3,
  surface: 'wet',
  ground: 'apron',
  lighting: 'night',
  weather: 'rain',
  fog: 0.3,
  skyline: 'dock',
  sections: [
    straight(LENGTH.MEDIUM),
    bend(LENGTH.LONG, CURVE.EASY),
    section(LENGTH.SHORT, LENGTH.MEDIUM, LENGTH.SHORT, -CURVE.MEDIUM, HILL.NONE),
    straight(LENGTH.SHORT),
    bend(LENGTH.MEDIUM, CURVE.HARD),
    bend(LENGTH.MEDIUM, -CURVE.MEDIUM, HILL.LOW),
    straight(LENGTH.LONG),
    bend(LENGTH.LONG, -CURVE.EASY),
    bend(LENGTH.SHORT, CURVE.MEDIUM),
    straight(LENGTH.MEDIUM, HILL.LOW),
    bend(LENGTH.MEDIUM, CURVE.EASY),
    straight(LENGTH.MEDIUM),
  ],
  scenery: [
    sceneryBand(SCENERY.LAMP, 6, 1.1),
    sceneryBand(SCENERY.WAREHOUSE, 22, 2.5),
    sceneryBand(SCENERY.BUOY, 16, 2.6),
    sceneryBand(SCENERY.BARRIER, 9, 1.3),
  ],
  props: [
    { kind: SCENERY.CRANE, at: 0.34, offset: 3.6, scale: 1.6 },
  ],
};
