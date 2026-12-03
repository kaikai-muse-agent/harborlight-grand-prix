// Weather systems: rain streaks and road spray on Rain Dock, drifting fog
// banks on Fog Lighthouse. Weather is a track property with real physics
// consequences (tireModel wet grip) — the visuals just make it legible.

import { mulberry32 } from './rng.js';

export function makeWeather(kind) {
  return { kind, drops: [], fogPhase: 0, rng: mulberry32(777) };
}

export function updateWeather(w, dt, width, height) {
  w.fogPhase += dt * 0.11;
  if (w.kind !== 'rain') return;
  while (w.drops.length < 130) {
    w.drops.push({ x: w.rng() * width, y: w.rng() * height, v: 900 + w.rng() * 500 });
  }
  for (const d of w.drops) {
    d.y += d.v * dt;
    d.x += 130 * dt;
    if (d.y > height) { d.y = -12; d.x = w.rng() * width; }
  }
}

export function drawWeather(ctx, w, width, height) {
  if (w.kind === 'rain') {
    ctx.strokeStyle = 'rgba(180, 205, 240, 0.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const d of w.drops) {
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 3, d.y + 13);
    }
    ctx.stroke();
  } else if (w.kind === 'fog') {
    for (let i = 0; i < 4; i++) {
      const y = height * (0.34 + i * 0.13);
      const x = Math.sin(w.fogPhase + i * 1.9) * width * 0.14;
      const g = ctx.createRadialGradient(width / 2 + x, y, 10, width / 2 + x, y, width * 0.55);
      g.addColorStop(0, 'rgba(190, 202, 216, 0.20)');
      g.addColorStop(1, 'rgba(190, 202, 216, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, y - 90, width, 180);
    }
  }
}

export function weatherGripNote(track) {
  if (track.weather === 'rain') return 'Wet dock: tyre grip is down — brake earlier.';
  if (track.weather === 'fog') return 'Sea fog: watch the minimap, corners arrive late.';
  return '';
}
