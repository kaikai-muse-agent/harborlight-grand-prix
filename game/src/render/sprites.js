// Roadside scenery, drawn procedurally per kind: lamps, cranes, container
// stacks, warehouses, masts, buoys, palms, barriers and signs. Each kind
// is a small canvas drawing anchored at the segment's projected position
// and scaled by the projection, so near objects sweep past fast — the
// reference density that makes speed readable in a still frame.

import { shade } from '../palette.js';

const CONTAINER_COLORS = ['#b6502e', '#2e6fb0', '#3f7d4e', '#8a6d2f', '#6b4a8a', '#a03d55'];

function containerColor(kind, index) {
  return CONTAINER_COLORS[Math.abs(index) % CONTAINER_COLORS.length];
}

export function drawSprite(ctx, kind, x, y, scale, index, lighting) {
  const s = scale;
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'lamp') {
    ctx.fillStyle = '#10141c';
    ctx.fillRect(-2 * s, -64 * s, 4 * s, 64 * s);
    ctx.fillRect(-2 * s, -64 * s, 16 * s, 3 * s);
    const glow = lighting === 'day' ? 0.25 : 0.95;
    ctx.fillStyle = `rgba(255, 196, 92, ${glow})`;
    ctx.beginPath();
    ctx.arc(15 * s, -60 * s, 5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 196, 92, ${glow * 0.16})`;
    ctx.beginPath();
    ctx.arc(15 * s, -60 * s, 17 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'crane') {
    ctx.fillStyle = shade('#232c3f', lighting === 'night' ? 0.8 : 1);
    ctx.fillRect(-4 * s, -150 * s, 8 * s, 150 * s);
    ctx.fillRect(-70 * s, -150 * s, 150 * s, 8 * s);
    ctx.fillRect(46 * s, -142 * s, 3 * s, 42 * s);
    ctx.fillStyle = containerColor(kind, index);
    ctx.fillRect(34 * s, -100 * s, 26 * s, 14 * s);
  } else if (kind === 'container') {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        if ((index + row + col) % 4 === 3) continue;
        ctx.fillStyle = shade(containerColor(kind, index + row * 2 + col), 0.85);
        ctx.fillRect((-46 + col * 48) * s, (-16 - row * 17) * s, 44 * s, 15 * s);
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        for (let rib = 0; rib < 4; rib++) ctx.fillRect((-42 + col * 48 + rib * 11) * s, (-16 - row * 17) * s, 2 * s, 15 * s);
      }
    }
  } else if (kind === 'warehouse') {
    ctx.fillStyle = shade('#2a3350', lighting === 'night' ? 0.75 : 1);
    ctx.fillRect(-60 * s, -44 * s, 120 * s, 44 * s);
    ctx.beginPath();
    ctx.moveTo(-66 * s, -44 * s);
    ctx.lineTo(0, -62 * s);
    ctx.lineTo(66 * s, -44 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(245, 165, 36, 0.8)';
    for (let i = 0; i < 5; i++) ctx.fillRect((-48 + i * 22) * s, -34 * s, 9 * s, 10 * s);
  } else if (kind === 'mast') {
    ctx.fillStyle = '#141a28';
    ctx.fillRect(-2 * s, -96 * s, 4 * s, 96 * s);
    ctx.beginPath();
    ctx.moveTo(-26 * s, 0);
    ctx.lineTo(0, -92 * s);
    ctx.lineTo(28 * s, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(230, 235, 245, 0.75)';
    ctx.fill();
  } else if (kind === 'buoy') {
    ctx.fillStyle = '#c8433c';
    ctx.beginPath();
    ctx.moveTo(-9 * s, 0);
    ctx.lineTo(0, -20 * s);
    ctx.lineTo(9 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-9 * s, -9 * s, 18 * s, 4 * s);
  } else if (kind === 'palm') {
    ctx.fillStyle = '#4a3a26';
    ctx.fillRect(-3 * s, -54 * s, 6 * s, 54 * s);
    ctx.strokeStyle = '#2e6b3a';
    ctx.lineWidth = 4 * s;
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * (0.15 + i * 0.17);
      ctx.beginPath();
      ctx.moveTo(0, -54 * s);
      ctx.quadraticCurveTo(Math.cos(a) * 22 * s, -54 * s + Math.sin(a) * 18 * s - 8 * s, Math.cos(a) * 34 * s, -54 * s + Math.sin(a) * 30 * s + 8 * s);
      ctx.stroke();
    }
  } else if (kind === 'barrier') {
    ctx.fillStyle = '#c8433c';
    ctx.fillRect(-30 * s, -12 * s, 60 * s, 8 * s);
    ctx.fillStyle = '#e8e4da';
    ctx.fillRect(-18 * s, -12 * s, 10 * s, 8 * s);
    ctx.fillRect(4 * s, -12 * s, 10 * s, 8 * s);
  } else if (kind === 'sign') {
    ctx.fillStyle = '#10141c';
    ctx.fillRect(-2 * s, -44 * s, 4 * s, 44 * s);
    ctx.fillStyle = '#274069';
    ctx.fillRect(-20 * s, -58 * s, 40 * s, 18 * s);
    ctx.fillStyle = '#f2ead8';
    ctx.font = `bold ${9 * s}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('HBR', 0, -45 * s);
  }
  ctx.restore();
}

export function spriteScale(screenW) {
  return Math.max(0.05, screenW / 340);
}
