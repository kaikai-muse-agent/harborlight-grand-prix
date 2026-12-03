// Road polygon drawing: one trapezoid per segment (grass/apron, rumble
// strip, asphalt, lane markers), plus the fog blend that sells the
// harbour weather. Drawn far-to-near by renderRace in screens/race.js.

import { PALETTE, roadColorsFor, groundColorsFor, shade } from '../palette.js';

function polygon(ctx, x1, y1, x2, y2, x3, y3, x4, y4, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.lineTo(x4, y4);
  ctx.closePath();
  ctx.fill();
}

export function drawSegment(ctx, width, segment, fogFactor) {
  const p1 = segment.p1.screen;
  const p2 = segment.p2.screen;
  if (p2.y >= p1.y) return; // behind a hill crest: clipped away
  const [roadCol, rumbleCol] = roadColorsFor(segment.surface, segment.colorBand);
  const groundCol = groundColorsFor(segment.ground, segment.colorBand);

  // Ground band across the whole width.
  ctx.fillStyle = groundCol;
  ctx.fillRect(0, p2.y, width, p1.y - p2.y);

  const r1 = p1.w / 10;
  const r2 = p2.w / 10;
  polygon(ctx, p1.x - p1.w - r1, p1.y, p1.x - p1.w, p1.y, p2.x - p2.w, p2.y, p2.x - p2.w - r2, p2.y, rumbleCol);
  polygon(ctx, p1.x + p1.w + r1, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x + p2.w + r2, p2.y, rumbleCol);
  polygon(ctx, p1.x - p1.w, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x - p2.w, p2.y, roadCol);

  if (segment.colorBand) {
    const l1 = p1.w / 90;
    const l2 = p2.w / 90;
    for (const laneX of [-0.333, 0.333]) {
      polygon(
        ctx,
        p1.x + p1.w * laneX - l1, p1.y, p1.x + p1.w * laneX + l1, p1.y,
        p2.x + p2.w * laneX + l2, p2.y, p2.x + p2.w * laneX - l2, p2.y,
        shade(PALETTE.road.laneLine, segment.surface === 'wet' ? 0.75 : 1),
      );
    }
  }
  if (fogFactor > 0.01) {
    ctx.fillStyle = `rgba(168, 182, 200, ${Math.min(0.85, fogFactor)})`;
    ctx.fillRect(0, p2.y, width, p1.y - p2.y);
  }
}

export function fogFactorFor(segmentDepth, trackFog) {
  return Math.max(0, Math.min(1, segmentDepth * trackFog * 1.4 - 0.08));
}
