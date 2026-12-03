// Builds the segment list for a track definition: eased curve and hill
// profiles, rumble banding, scenery placement, sprite props and the three
// sector boundaries. The same segment list drives rendering, physics,
// checkpoints and the minimap, so what the player sees is what is timed.

import { CONFIG } from '../config.js';
import { mulberry32 } from '../rng.js';

function easeIn(a, b, t) { return a + (b - a) * t * t; }
function easeInOut(a, b, t) { return a + (b - a) * (-Math.cos(t * Math.PI) / 2 + 0.5); }

function lastY(segments) {
  return segments.length === 0 ? 0 : segments[segments.length - 1].p2.world.y;
}

function addSegment(segments, curve, y, opts) {
  const n = segments.length;
  segments.push({
    index: n,
    curve,
    p1: { world: { y: lastY(segments), z: n * CONFIG.segmentLength }, camera: {}, screen: {} },
    p2: { world: { y, z: (n + 1) * CONFIG.segmentLength }, camera: {}, screen: {} },
    sprites: [],
    cars: [],
    colorBand: Math.floor(n / CONFIG.rumbleLength) % 2 === 0,
    surface: opts.surface,
    ground: opts.ground,
    fog: opts.fog,
    sector: 0,
  });
}

function addRoad(segments, enter, hold, leave, curve, hill, opts) {
  const startY = lastY(segments);
  const endY = startY + hill * CONFIG.segmentLength / 100 * 10;
  const total = enter + hold + leave;
  for (let n = 0; n < enter; n++) addSegment(segments, easeIn(0, curve, n / enter), easeInOut(startY, endY, n / total), opts);
  for (let n = 0; n < hold; n++) addSegment(segments, curve, easeInOut(startY, endY, (enter + n) / total), opts);
  for (let n = 0; n < leave; n++) addSegment(segments, easeInOut(curve, 0, n / leave), easeInOut(startY, endY, (enter + hold + n) / total), opts);
}

export function buildTrack(trackDef, seed) {
  const segments = [];
  const opts = { surface: trackDef.surface, ground: trackDef.ground, fog: trackDef.fog ?? 0 };
  for (const s of trackDef.sections) {
    addRoad(segments, s.enter, s.hold, s.leave, s.curve, s.hill, opts);
  }
  // Start/finish straight: force the opening segments flat and uncurved so
  // the grid, the start lights and the finish line always read clearly.
  for (let n = 0; n < CONFIG.drawDistance / 4; n++) {
    if (segments[n]) { segments[n].curve = 0; }
  }
  const rng = mulberry32(seed + trackDef.id.length * 131);
  for (const band of trackDef.scenery ?? []) {
    for (let n = 10; n < segments.length - 10; n += band.every) {
      const jitter = Math.floor(rng() * 3);
      const seg = segments[n + jitter];
      if (!seg) continue;
      const side = rng() > 0.5 ? 1 : -1;
      seg.sprites.push({ kind: band.kind, offset: side * (band.offset + rng() * 0.7), scale: 1 });
    }
  }
  for (const prop of trackDef.props ?? []) {
    const seg = segments[Math.floor(prop.at * segments.length)];
    if (seg) seg.sprites.push({ kind: prop.kind, offset: prop.offset, scale: prop.scale ?? 1 });
  }
  const third = Math.floor(segments.length / 3);
  segments.forEach((seg, i) => { seg.sector = Math.min(2, Math.floor(i / third)); });
  return segments;
}

export function findSegment(segments, z) {
  const idx = Math.floor(z / CONFIG.segmentLength) % segments.length;
  return segments[idx];
}

export function trackLengthOf(segments) {
  return segments.length * CONFIG.segmentLength;
}
