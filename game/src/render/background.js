// Parallax harbour skyline: three layers (far shore and cranes, mid
// warehouses and masts, near lamp row) that slide at different rates as
// the road curves, so a bend visibly swings the world past the car.

import { shade } from '../palette.js';

function layer(ctx, width, height, offset, color, draw) {
  ctx.fillStyle = color;
  const span = width * 1.5;
  for (let rep = -1; rep <= 1; rep++) {
    const baseX = rep * span - (offset % span);
    draw(ctx, baseX, width, height);
  }
}

function craneSilhouette(ctx, x, groundY, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, groundY - h, 8, h);
  ctx.fillRect(x - h * 0.5, groundY - h, h * 1.1, 7);
  ctx.fillRect(x + h * 0.42, groundY - h + 7, 3, h * 0.28);
}

export function drawBackground(ctx, width, height, skyOffset, lighting) {
  const horizon = height * 0.56;
  const dark = lighting === 'night' ? 0.55 : 0.8;
  // Far layer: distant shore blocks and crane arms.
  layer(ctx, width, height, skyOffset * 60, shade('#22345e', dark), (c, baseX) => {
    c.fillRect(baseX + 40, horizon - 60, 300, 60);
    c.fillRect(baseX + 420, horizon - 44, 220, 44);
    c.fillRect(baseX + 760, horizon - 70, 260, 70);
    craneSilhouette(c, baseX + 620, horizon, 120, shade('#1a2a4e', dark));
    craneSilhouette(c, baseX + 1080, horizon, 100, shade('#1a2a4e', dark));
  });
  // Mid layer: warehouses with lit windows, ship masts.
  layer(ctx, width, height, skyOffset * 160, shade('#16233f', dark), (c, baseX) => {
    c.fillRect(baseX + 120, horizon - 38, 200, 38);
    c.fillRect(baseX + 520, horizon - 30, 150, 30);
    c.fillRect(baseX + 900, horizon - 42, 240, 42);
    c.fillStyle = lighting === 'day' ? '#16233f' : '#f5a524';
    for (let i = 0; i < 12; i++) {
      c.globalAlpha = lighting === 'night' || lighting === 'dusk' ? 0.85 : 0.15;
      c.fillRect(baseX + 140 + (i % 6) * 30, horizon - 30 + Math.floor(i / 6) * 14, 7, 6);
      c.fillRect(baseX + 920 + (i % 8) * 26, horizon - 34 + Math.floor(i / 8) * 15, 7, 6);
    }
    c.globalAlpha = 1;
    c.fillStyle = shade('#16233f', dark);
    c.fillRect(baseX + 700, horizon - 88, 4, 88);
    c.beginPath();
    c.moveTo(baseX + 660, horizon - 6);
    c.lineTo(baseX + 702, horizon - 84);
    c.lineTo(baseX + 744, horizon - 6);
    c.closePath();
    c.fill();
  });
  // Water strip between skyline and road shoulders.
  const wg = ctx.createLinearGradient(0, horizon, 0, horizon + 26);
  wg.addColorStop(0, lighting === 'night' ? '#0d1830' : '#274069');
  wg.addColorStop(1, lighting === 'night' ? '#0a1428' : '#1d3257');
  ctx.fillStyle = wg;
  ctx.fillRect(0, horizon, width, 26);
}
