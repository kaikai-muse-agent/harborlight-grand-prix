// Track authoring helpers. A track file describes its course as a list of
// road sections (enter/hold/leave lengths, curve, hill) plus scenery bands;
// trackBuilder.js turns that description into the segment list the renderer
// and physics share. Curves are never geometry: the road stays straight in
// world space and each segment accumulates a sideways render offset.

export const LENGTH = { SHORT: 25, MEDIUM: 50, LONG: 100 };
export const CURVE = { NONE: 0, EASY: 2, MEDIUM: 4, HARD: 6, HAIRPIN: 8 };
export const HILL = { NONE: 0, LOW: 20, MEDIUM: 40, HIGH: 60 };

export function section(enter, hold, leave, curve, hill, opts = {}) {
  return { enter, hold, leave, curve, hill, ...opts };
}

export function straight(length = LENGTH.MEDIUM, hill = HILL.NONE) {
  return section(length, length, length, CURVE.NONE, hill);
}

export function bend(length, curve, hill = HILL.NONE) {
  return section(length, length, length, curve, hill);
}

export function sCurve(length, first, second) {
  return [
    section(length, length, length, first, HILL.NONE),
    section(length, length, length, second, HILL.NONE),
  ];
}

export function totalSectionsLength(sections) {
  return sections.reduce((sum, s) => sum + s.enter + s.hold + s.leave, 0);
}

// Scenery vocabulary the renderer knows how to draw beside the road.
export const SCENERY = {
  LAMP: 'lamp',
  CRANE: 'crane',
  CONTAINER: 'container',
  LIGHTHOUSE: 'lighthouse',
  BUOY: 'buoy',
  WAREHOUSE: 'warehouse',
  MAST: 'mast',
  SIGN: 'sign',
  PALM: 'palm',
  BARRIER: 'barrier',
};

export function sceneryBand(kind, every, offset = 0.9) {
  return { kind, every, offset };
}
