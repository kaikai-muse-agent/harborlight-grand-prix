// How to race: the controls and the three systems a new player must
// understand — braking early for corners, the drift-to-nitro loop, and
// the slipstream — plus the honest note about AI balance.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { rubberBandDescription } from '../ai/rubberBand.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';

const LINES = [
  ['DRIVE', 'Arrows or WASD. Up is throttle, down is brake.'],
  ['DRIFT', 'Hold SPACE with steering above a third of top speed. The tail steps out; a clean slide charges the nitro tank.'],
  ['NITRO', 'SHIFT spends one full tank segment: more acceleration, more top speed, a wider view. Charge it by drifting and by sitting in a rival\u2019s slipstream.'],
  ['CORNERS', 'Brake before the bend, not in it. The tyre model gives grip back as you unwind the steering.'],
  ['THE FIELD', 'Seven named drivers, each with a skill sheet. Vex Marlowe brakes latest and defends the inside — pass on the straights or not at all.'],
  ['BALANCE', rubberBandDescription()],
  ['THE CUP', 'Win credits, buy parts in the garage — four lines, four tiers each — and take the Harborlight Cup on points.'],
];

export function drawHowto(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawTitleBlock(ctx, width, 'HOW TO RACE', 'Ninety seconds of reading, three tenths a lap.');
  ctx.textAlign = 'left';
  let y = 200;
  for (const [head, body] of LINES) {
    ctx.fillStyle = PALETTE.ui.accent;
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(head, 190, y);
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = '16px sans-serif';
    wrapText(ctx, body, 330, y, 760, 21);
    y += 64;
  }
  drawFooter(ctx, width, height, 'ESC back');
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let ly = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, ly);
      line = word;
      ly += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, ly);
}

export function updateHowto(input) {
  if (input.backPressed || input.confirmPressed) gotoScreen('title');
  void state;
}
