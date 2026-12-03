// Cup standings: the points table with races remaining, drawn between
// championship races and as screenshot evidence that the cup is a real
// season, not a set of disconnected sprints.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { DRIVERS, cupById } from '../registries.js';
import { standingsTable, cupFinished, cupChampion } from '../modes/championship.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';

export function drawStandings(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  const cup = cupById(state.cupId);
  drawTitleBlock(ctx, width, `${cup.name.toUpperCase()} — STANDINGS`, `After ${state.cupRaceIndex} of ${cup.races.length} races · points ${cup.points.join('-')}`);
  const rows = standingsTable(DRIVERS);
  ctx.textAlign = 'left';
  rows.forEach((r, i) => {
    const y = 210 + i * 46;
    ctx.fillStyle = r.me ? 'rgba(245,165,36,0.18)' : 'rgba(8,13,28,0.55)';
    ctx.fillRect(320, y - 28, 640, 40);
    ctx.fillStyle = i === 0 ? PALETTE.ui.accent : PALETTE.ui.text;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`${i + 1}.`, 344, y);
    const driver = DRIVERS.find((d) => d.id === r.id);
    if (driver) { ctx.fillStyle = driver.paint.body; ctx.fillRect(392, y - 15, 15, 15); }
    ctx.fillStyle = r.me ? PALETTE.ui.accent : PALETTE.ui.text;
    ctx.fillText(r.name, 420, y);
    ctx.textAlign = 'right';
    ctx.fillText(`${r.points} pts`, 936, y);
    ctx.textAlign = 'left';
  });
  const leader = rows[0];
  const mine = rows.find((r) => r.me);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.font = '16px sans-serif';
  if (cupFinished()) {
    const champ = cupChampion();
    ctx.fillText(champ && champ[0] === 'YOU' ? 'CHAMPION — the Harborlight Cup is yours.' : `${leader.name} takes the cup. The harbour remembers.`, width / 2, 620);
  } else {
    const gap = leader && mine ? leader.points - mine.points : 0;
    ctx.fillText(gap > 0 ? `${leader.name} leads you by ${gap} points with ${cup.races.length - state.cupRaceIndex} races left.` : 'You lead the cup. Defend it.', width / 2, 620);
  }
  drawFooter(ctx, width, height, 'ENTER next race · ESC title');
}

export function updateStandings(input) {
  if (input.confirmPressed) gotoScreen(cupFinished() ? 'title' : 'trackSelect');
  if (input.backPressed) gotoScreen('title');
}
