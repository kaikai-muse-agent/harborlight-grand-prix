// Track minimap and progress bar: the closed course drawn from the same
// segment curve data (integrating each segment's curve into a top-down
// outline), with a dot per car. It puts the whole race's shape into the
// HUD — the top-down information a chase camera cannot show.

export function buildMinimapPath(segments) {
  // Polar course outline: the lap fraction sweeps one full turn while the
  // radius breathes with the smoothed curvature — corners pull the line
  // inward, straights let it swell. The outline always closes, like the
  // circuit diagrams on a real timing screen.
  const points = [];
  const samples = 180;
  const step = Math.max(1, Math.floor(segments.length / samples));
  const smoothed = [];
  for (let i = 0; i < samples; i++) {
    let acc = 0;
    let n = 0;
    for (let k = -4; k <= 4; k++) {
      const seg = segments[Math.min(segments.length - 1, Math.max(0, i * step + k * step))];
      acc += seg.curve;
      n += 1;
    }
    smoothed.push(acc / n);
  }
  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const bend = Math.min(1, Math.abs(smoothed[i]) / 6);
    const r = 100 - bend * 34 + Math.sin(theta * 3 + 1.2) * 7;
    points.push({ x: Math.sin(theta) * r, y: -Math.cos(theta) * r * 0.78 });
  }
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  return { points, minX, maxX, minY, maxY };
}

export function drawMinimap(ctx, x, y, w, h, minimap, race) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 13, 28, 0.72)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#3d5a80';
  ctx.strokeRect(x, y, w, h);
  const sx = (w - 16) / Math.max(1, minimap.maxX - minimap.minX);
  const sy = (h - 16) / Math.max(1, minimap.maxY - minimap.minY);
  const s = Math.min(sx, sy);
  const px = (p) => x + 8 + (p.x - minimap.minX) * s;
  const py = (p) => y + 8 + (p.y - minimap.minY) * s;
  ctx.strokeStyle = '#e8e4da';
  ctx.lineWidth = 3;
  ctx.beginPath();
  minimap.points.forEach((p, i) => (i === 0 ? ctx.moveTo(px(p), py(p)) : ctx.lineTo(px(p), py(p))));
  ctx.closePath();
  ctx.stroke();
  const dotAt = (distance) => {
    const frac = ((distance / race.trackLength) % 1 + 1) % 1;
    const idx = Math.min(minimap.points.length - 1, Math.floor(frac * minimap.points.length));
    return minimap.points[idx];
  };
  for (const car of race.cars) {
    const p = dotAt(car.totalDistance + race.trackLength);
    ctx.fillStyle = car.paint.body;
    ctx.beginPath();
    ctx.arc(px(p), py(p), 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const me = dotAt(race.playerTotalDistance());
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(px(me), py(me), 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0a0f1e';
  ctx.stroke();
  ctx.restore();
}

export function drawProgressBar(ctx, x, y, w, race) {
  ctx.fillStyle = 'rgba(8, 13, 28, 0.72)';
  ctx.fillRect(x, y, w, 10);
  const frac = ((race.playerTotalDistance() / (race.trackLength * race.totalLaps)) % 1 + 1) % 1;
  ctx.fillStyle = '#f5a524';
  ctx.fillRect(x, y, w * frac, 10);
  for (const car of race.cars) {
    const f = ((car.totalDistance / (race.trackLength * race.totalLaps)) % 1 + 1) % 1;
    ctx.fillStyle = car.paint.body;
    ctx.fillRect(x + w * f - 2, y - 2, 4, 14);
  }
}
