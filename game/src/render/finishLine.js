// Start/finish line rendering: a chequered band across the road on
// segment zero and a gantry with the HARBORLIGHT banner over it, so the
// line means something in a screenshot — crossing it is the whole game.

export function isStartSegment(segment) {
  return segment.index === 0;
}

export function drawFinishBand(ctx, segment) {
  const p1 = segment.p1.screen;
  const p2 = segment.p2.screen;
  const rows = 2;
  const cols = 10;
  for (let r = 0; r < rows; r++) {
    const yA = p1.y + ((p2.y - p1.y) * r) / rows;
    const yB = p1.y + ((p2.y - p1.y) * (r + 1)) / rows;
    const xA = p1.x - p1.w;
    const wA = p1.w * 2;
    const xB = p2.x - p2.w;
    const wB = p2.w * 2;
    for (let c = 0; c < cols; c++) {
      const t0 = c / cols;
      const t1 = (c + 1) / cols;
      ctx.fillStyle = (r + c) % 2 === 0 ? '#ece7da' : '#10141c';
      ctx.beginPath();
      ctx.moveTo(xA + wA * t0, yA);
      ctx.lineTo(xA + wA * t1, yA);
      ctx.lineTo(xB + wB * t1, yB);
      ctx.lineTo(xB + wB * t0, yB);
      ctx.closePath();
      ctx.fill();
    }
  }
}

export function drawGantry(ctx, width, horizonY, trackName) {
  const top = horizonY - 64;
  ctx.fillStyle = '#141a28';
  ctx.fillRect(width * 0.16, top, 10, 64);
  ctx.fillRect(width * 0.84 - 10, top, 10, 64);
  ctx.fillStyle = '#1d2a47';
  ctx.fillRect(width * 0.16, top, width * 0.68, 26);
  ctx.fillStyle = '#f5a524';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`HARBORLIGHT GRAND PRIX — ${trackName.toUpperCase()}`, width / 2, top + 18);
}
