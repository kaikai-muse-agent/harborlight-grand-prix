// Sky gradient by lighting condition, drawn before the skyline layers.
// Dusk gets the game's one warm band; night is deep harbour blue; dawn
// warms from the east; rain and fog flatten toward grey.

import { PALETTE } from '../palette.js';

function gradient(ctx, width, height, top, horizon) {
  const g = ctx.createLinearGradient(0, 0, 0, height * 0.62);
  g.addColorStop(0, top);
  g.addColorStop(1, horizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height * 0.62);
}

export function drawSky(ctx, width, height, lighting, weather) {
  const s = PALETTE.sky;
  if (weather === 'rain') return gradient(ctx, width, height, s.rainTop, s.rainHorizon);
  if (weather === 'fog') return gradient(ctx, width, height, s.fogTop, s.fogHorizon);
  if (lighting === 'night') return gradient(ctx, width, height, s.nightTop, s.nightHorizon);
  if (lighting === 'dawn') return gradient(ctx, width, height, s.dawnTop, s.dawnHorizon);
  return gradient(ctx, width, height, s.duskTop, s.duskHorizon);
}

export function drawStars(ctx, width, height, lighting, time) {
  if (lighting !== 'night') return;
  ctx.fillStyle = 'rgba(240,244,255,0.8)';
  for (let i = 0; i < 70; i++) {
    const x = ((i * 173) % 1000) / 1000 * width;
    const y = ((i * 97) % 380) / 1000 * height;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.7 + i));
    ctx.globalAlpha = tw * 0.8;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

export function drawMoon(ctx, width, height, lighting) {
  if (lighting !== 'night') return;
  ctx.fillStyle = '#e8ecf5';
  ctx.beginPath();
  ctx.arc(width * 0.82, height * 0.13, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200,210,230,0.5)';
  ctx.beginPath();
  ctx.arc(width * 0.815, height * 0.125, 17, 0, Math.PI * 2);
  ctx.fill();
}
