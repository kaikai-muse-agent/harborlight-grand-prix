// Results screen: the finishing order with times, the player's lap
// table, credits and points earned, and any achievements the race
// unlocked — the moment the race becomes career progress.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { formatTime } from '../records.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';

export function buildResults(race) {
  const rows = race.cars.map((c) => ({
    place: c.place, name: c.name, driverId: c.driver.id,
    time: c.finished ? c.finishTime : null, me: false, color: c.paint.body,
  }));
  rows.push({ place: race.place, name: 'You', driverId: null, time: race.finishTime, me: true, color: '#ffffff' });
  rows.sort((a, b) => a.place - b.place);
  return rows;
}

export function drawResults(ctx, width, height, race, extras) {
  drawMenuBackground(ctx, width, height, 0);
  const won = race.place === 1;
  drawTitleBlock(ctx, width, won ? 'VICTORY AT THE HARBOUR' : `FINISHED P${race.place}`, `${race.track.name} · ${race.totalLaps} laps`);
  const rows = buildResults(race);
  ctx.textAlign = 'left';
  rows.forEach((r, i) => {
    const y = 190 + i * 40;
    ctx.fillStyle = r.me ? 'rgba(245,165,36,0.18)' : 'rgba(8,13,28,0.55)';
    ctx.fillRect(300, y - 26, 680, 36);
    ctx.fillStyle = r.color;
    ctx.fillRect(312, y - 16, 14, 14);
    ctx.fillStyle = r.me ? PALETTE.ui.accent : PALETTE.ui.text;
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText(`${r.place}.  ${r.name}`, 340, y);
    ctx.font = '16px monospace';
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.textAlign = 'right';
    ctx.fillText(r.time ? formatTime(r.time) : 'DNF', 960, y);
    ctx.textAlign = 'left';
  });
  const lapY = 190 + rows.length * 40 + 26;
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('YOUR LAPS', 300, lapY);
  ctx.font = '15px monospace';
  ctx.fillStyle = PALETTE.ui.dim;
  race.lapTimes.forEach((t, i) => {
    ctx.fillText(`Lap ${i + 1}  ${formatTime(t)}${t === race.bestLapTime ? '  ★ best' : ''}`, 300 + (i % 3) * 230, lapY + 26 + Math.floor(i / 3) * 22);
  });
  if (extras?.unlocked?.length) {
    ctx.fillStyle = PALETTE.ui.accent;
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`UNLOCKED: ${extras.unlocked.map((a) => a.name).join(' · ')}`, 300, lapY + 84);
  }
  if (extras?.verdict) {
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = '16px sans-serif';
    ctx.fillText(extras.verdict, 300, lapY + 112);
  }
  drawFooter(ctx, width, height, 'ENTER continue · ESC title');
}

export function updateResults(input, onContinue) {
  if (input.confirmPressed) onContinue();
  if (input.backPressed) gotoScreen('title');
}
