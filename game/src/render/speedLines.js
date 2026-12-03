// Speed lines and edge streaks: short radial streaks at the frame edges
// whose length and opacity scale with speed and nitro. Together with the
// FOV kick (camera.js) they make velocity visible in a single frame.

import { mulberry32 } from '../rng.js';

export function drawSpeedLines(ctx, width, height, speedT, nitroActive, time) {
  const intensity = Math.max(0, speedT - 0.55) * (nitroActive ? 1.7 : 1);
  if (intensity <= 0.02) return;
  const rng = mulberry32(1234);
  ctx.save();
  ctx.strokeStyle = `rgba(230, 238, 250, ${Math.min(0.5, intensity * 0.55)})`;
  ctx.lineWidth = 2;
  const cx = width / 2;
  const cy = height * 0.55;
  for (let i = 0; i < 26; i++) {
    const side = rng() > 0.5 ? 1 : -1;
    const edgeX = cx + side * (width * (0.36 + rng() * 0.13));
    const y = rng() * height;
    const drift = ((time * (300 + speedT * 500) + i * 89) % 160) - 80;
    const len = 24 + intensity * 90;
    ctx.beginPath();
    ctx.moveTo(edgeX, y + drift * 0.2);
    ctx.lineTo(edgeX + (edgeX - cx) * 0.04 - side * len * 0.3, y + drift * 0.2 + (y - cy) * 0.05);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawVignette(ctx, width, height, nitroActive) {
  const g = ctx.createRadialGradient(width / 2, height / 2, height * 0.42, width / 2, height / 2, height * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, nitroActive ? 'rgba(20, 6, 0, 0.42)' : 'rgba(0,0,0,0.3)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
}
