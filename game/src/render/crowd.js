// Spectator silhouettes along the start straight: rows of simple figures
// with harbour-festival flags, denser near the finish line. They exist so
// the start and finish frames feel attended, not empty.

import { mulberry32 } from '../rng.js';

export function drawCrowd(ctx, x, y, width, scale, seed, time) {
  const rng = mulberry32(seed);
  const rows = 3;
  ctx.save();
  ctx.translate(x, y);
  for (let r = 0; r < rows; r++) {
    const rowY = -r * 13 * scale;
    const count = Math.floor(width / (11 * scale));
    for (let i = 0; i < count; i++) {
      const px = i * 11 * scale + rng() * 4 * scale;
      const hue = ['#c95fa0', '#2e6fb0', '#57d977', '#f5a524', '#e2483d'][Math.floor(rng() * 5)];
      const bob = Math.sin(time * 2.4 + i * 1.7 + r) * 1.4 * scale;
      ctx.fillStyle = hue;
      ctx.beginPath();
      ctx.arc(px, rowY - 8 * scale + bob, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(px - 3 * scale, rowY - 5 * scale + bob, 6 * scale, 7 * scale);
    }
  }
  // Festival flags on a string above the crowd.
  ctx.strokeStyle = 'rgba(240, 240, 240, 0.5)';
  ctx.lineWidth = Math.max(1, scale);
  ctx.beginPath();
  ctx.moveTo(0, -52 * scale);
  ctx.quadraticCurveTo(width / 2, -40 * scale, width, -52 * scale);
  ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const fx = (i / 10) * width + 4 * scale;
    const fy = -52 * scale + Math.sin((i / 10) * Math.PI) * 7 * scale;
    ctx.fillStyle = ['#c8433c', '#f5a524', '#2e6fb0', '#57d977'][i % 4];
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + 8 * scale, fy + 2 * scale);
    ctx.lineTo(fx, fy + 9 * scale);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
