// Pause overlay: resume, restart, settings and quit, drawn over the
// frozen race so pausing never loses the frame the player was reading.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { drawMenuList, menuNavigate } from './menuKit.js';

export function pauseItems() {
  return [
    { id: 'resume', label: 'Resume' },
    { id: 'restart', label: 'Restart race' },
    { id: 'settings', label: 'Settings' },
    { id: 'quit', label: 'Quit to title' },
  ];
}

export function drawPause(ctx, width, height) {
  ctx.fillStyle = 'rgba(4, 7, 15, 0.66)';
  ctx.fillRect(0, 0, width, height);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.font = 'bold 38px sans-serif';
  ctx.fillText('PAUSED', width / 2, height * 0.32);
  drawMenuList(ctx, width / 2 - 190, height * 0.42, pauseItems(), state.menuIndex, { width: 380 });
}

export function updatePause(input, actions) {
  const picked = menuNavigate(pauseItems(), { ...input, listX: 450, listY: height0() });
  if (!picked) return;
  if (picked.id === 'resume') actions.resume();
  if (picked.id === 'restart') actions.restart();
  if (picked.id === 'settings') gotoScreen('settings');
  if (picked.id === 'quit') actions.quit();
}

function height0() {
  return 720 * 0.42;
}
