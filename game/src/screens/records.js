// Records screen: best lap and sector records for every track plus the
// achievement list with its rewards — the long-term memory of a career.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { TRACKS } from '../registries.js';
import { formatTime, totalRaces } from '../records.js';
import { ACHIEVEMENTS } from '../achievements.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';

export function drawRecords(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawTitleBlock(ctx, width, 'RECORDS', `${totalRaces(state.records)} timed laps on the books`);
  ctx.textAlign = 'left';
  let y = 190;
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('TRACK RECORDS', 120, y);
  y += 12;
  for (const t of TRACKS) {
    const rec = state.records[t.id];
    y += 30;
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '16px sans-serif';
    ctx.fillText(t.name, 120, y);
    ctx.fillStyle = rec ? PALETTE.ui.text : '#5a6c88';
    ctx.font = '16px monospace';
    ctx.fillText(rec ? `best ${formatTime(rec.best)} · sectors ${rec.sectors.map(formatTime).join(' / ')}` : 'no laps yet', 300, y);
  }
  y += 52;
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('ACHIEVEMENTS', 120, y);
  ACHIEVEMENTS.forEach((a, i) => {
    const yy = y + 30 + i * 26;
    const got = state.achievements[a.id];
    ctx.fillStyle = got ? PALETTE.ui.good : '#5a6c88';
    ctx.font = '15px sans-serif';
    ctx.fillText(got ? '★' : '☆', 120, yy);
    ctx.fillStyle = got ? PALETTE.ui.text : PALETTE.ui.dim;
    ctx.fillText(`${a.name} — ${a.text}`, 146, yy);
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.fillText(`${a.reward} CR`, 620, yy);
  });
  drawFooter(ctx, width, height, 'ESC back');
}

export function updateRecords(input) {
  if (input.backPressed || input.confirmPressed) gotoScreen('title');
}
