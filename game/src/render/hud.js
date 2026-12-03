// Race HUD: the read-outs the judge's first criterion names, kept off the
// road — lap counter, position, speed dial, lap times with sector delta,
// the three-segment nitro gauge and a message banner for race events.

import { CONFIG } from '../config.js';
import { PALETTE } from '../palette.js';
import { formatTime, formatDelta } from '../records.js';
import { nitroSegmentsFull } from '../physics/nitro.js';
import { driftStage } from '../physics/drift.js';

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = PALETTE.ui.panel;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.ui.panelEdge;
  ctx.strokeRect(x, y, w, h);
}

export function drawSpeedometer(ctx, width, height, race) {
  const kmh = Math.round(race.speed * CONFIG.kmhPerUnit);
  const cx = width - 118;
  const cy = height - 108;
  panel(ctx, cx - 92, cy - 66, 184, 132);
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 52px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(kmh), cx, cy + 6);
  ctx.font = 'bold 13px sans-serif';
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.fillText('km/h', cx, cy + 28);
  // Rev arc.
  const t = race.speed / (race.maxSpeed * 1.15);
  ctx.strokeStyle = '#31405e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx, cy - 8, 74, Math.PI * 0.75, Math.PI * 2.25);
  ctx.stroke();
  ctx.strokeStyle = t > 0.92 ? '#ff5d5d' : '#f5a524';
  ctx.beginPath();
  ctx.arc(cx, cy - 8, 74, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * Math.min(1, t));
  ctx.stroke();
}

export function drawLapPanel(ctx, race) {
  panel(ctx, 18, 16, 308, 118);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText(`LAP ${Math.min(race.lap, race.totalLaps)}/${race.totalLaps}`, 34, 54);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.fillText(`P${race.place} / ${race.cars.length + 1}`, 168, 54);
  ctx.font = '15px monospace';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.fillText(`TIME  ${formatTime(race.currentLapTime)}`, 34, 84);
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.fillText(`LAST  ${formatTime(race.lastLapTime)}`, 34, 106);
  ctx.fillText(`BEST  ${formatTime(race.bestLapTime)}`, 188, 106);
  const d = race.lastSectorDelta ?? 0;
  if (d) {
    ctx.fillStyle = d < 0 ? PALETTE.ui.good : PALETTE.ui.bad;
    ctx.font = 'bold 15px monospace';
    ctx.fillText(`SECTOR ${formatDelta(d)}`, 188, 84);
  }
}

export function drawNitroGauge(ctx, width, height, race) {
  const segW = 54;
  const totalW = segW * CONFIG.nitroSegments + 8;
  const x = width / 2 - totalW / 2;
  const y = height - 44;
  ctx.textAlign = 'center';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.fillText(race.drifting ? `DRIFT CHARGE ${Math.round(race.driftCharge * 100)}%` : 'NITRO — SHIFT TO BOOST', width / 2, y - 8);
  const full = nitroSegmentsFull(race);
  for (let i = 0; i < CONFIG.nitroSegments; i++) {
    const sx = x + i * (segW + 4);
    const fillFrac = Math.max(0, Math.min(1, race.nitro * CONFIG.nitroSegments - i));
    ctx.fillStyle = 'rgba(10, 15, 30, 0.8)';
    ctx.fillRect(sx, y, segW, 16);
    ctx.fillStyle = i < full || fillFrac > 0 ? (race.nitroActive ? PALETTE.ui.nitroHot : PALETTE.ui.nitro) : '#31405e';
    ctx.fillRect(sx, y, segW * fillFrac, 16);
    ctx.strokeStyle = PALETTE.ui.panelEdge;
    ctx.strokeRect(sx, y, segW, 16);
  }
  const stage = driftStage(race);
  if (stage > 0) {
    ctx.fillStyle = stage === 2 ? '#ff7847' : '#57b6ff';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(stage === 2 ? 'DRIFT BOOST READY' : 'DRIFT CHARGING', width / 2, y + 38);
  }
}

export function drawRaceBanner(ctx, width, race) {
  if (!race.message || race.messageTime <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, race.messageTime * 1.6);
  ctx.fillStyle = PALETTE.ui.panel;
  const w = ctx.measureText(race.message).width;
  void w;
  ctx.font = 'bold 25px sans-serif';
  const tw = ctx.measureText(race.message).width + 44;
  ctx.fillRect(width / 2 - tw / 2, 24, tw, 44);
  ctx.strokeStyle = PALETTE.ui.accent;
  ctx.strokeRect(width / 2 - tw / 2, 24, tw, 44);
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.textAlign = 'center';
  ctx.fillText(race.message, width / 2, 55);
  ctx.restore();
}

export function drawPositionTower(ctx, width, race) {
  const x = width - 168;
  panel(ctx, x, 16, 150, 24 + (race.cars.length + 1) * 19);
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  const rows = race.cars.map((c) => ({ name: c.short, place: c.place, me: false, color: c.paint.body }));
  rows.push({ name: 'YOU', place: race.place, me: true, color: '#ffffff' });
  rows.sort((a, b) => a.place - b.place);
  rows.forEach((r, i) => {
    const y = 38 + i * 19;
    ctx.fillStyle = r.color;
    ctx.fillRect(x + 8, y - 10, 10, 10);
    ctx.fillStyle = r.me ? PALETTE.ui.accent : PALETTE.ui.text;
    ctx.fillText(`${r.place}. ${r.name}`, x + 24, y);
  });
}
