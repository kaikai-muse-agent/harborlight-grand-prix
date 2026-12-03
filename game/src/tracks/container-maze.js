// CONTAINER MAZE — a dawn sprint through the container terminal's service
// roads: fast straights chopped by ninety-degree turns between the stacks.

import { LENGTH, CURVE, HILL, section, straight, bend, SCENERY, sceneryBand } from './trackData.js';

export const containerMaze = {
  id: 'container-maze',
  name: 'Container Maze',
  tagline: 'Ninety-degree turns between the stacks, dawn light down the lanes.',
  laps: 3,
  surface: 'asphalt',
  ground: 'apron',
  lighting: 'dawn',
  weather: 'clear',
  fog: 0.08,
  skyline: 'yard',
  sections: [
    straight(LENGTH.LONG),
    bend(LENGTH.SHORT, CURVE.HARD),
    straight(LENGTH.MEDIUM),
    bend(LENGTH.SHORT, -CURVE.HARD),
    section(LENGTH.SHORT, LENGTH.MEDIUM, LENGTH.SHORT, CURVE.MEDIUM, HILL.LOW),
    straight(LENGTH.LONG),
    bend(LENGTH.SHORT, -CURVE.MEDIUM),
    bend(LENGTH.SHORT, CURVE.HARD),
    straight(LENGTH.MEDIUM, HILL.LOW),
    bend(LENGTH.MEDIUM, -CURVE.EASY),
    bend(LENGTH.MEDIUM, CURVE.MEDIUM),
    straight(LENGTH.LONG),
  ],
  scenery: [
    sceneryBand(SCENERY.CONTAINER, 6, 1.8),
    sceneryBand(SCENERY.LAMP, 7, 1.1),
    sceneryBand(SCENERY.WAREHOUSE, 30, 3.0),
    sceneryBand(SCENERY.SIGN, 17, 1.5),
  ],
  props: [
    { kind: SCENERY.CRANE, at: 0.62, offset: -3.2, scale: 1.8 },
  ],
};
