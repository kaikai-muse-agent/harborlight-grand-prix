// Settings: music and effects volume, difficulty (which scales the AI
// skill band), and the steering-assist toggle that draws the racing line.

import { state, gotoScreen } from '../state.js';
import { drawMenuBackground, drawTitleBlock, drawMenuList, menuNavigate, drawFooter } from './menuKit.js';
import { setVolume } from '../audio/audio.js';
import { saveGame } from '../save.js';

export function settingsItems() {
  const s = state.settings;
  return [
    { id: 'music', label: 'Music volume', note: `${Math.round(s.music * 100)}%` },
    { id: 'sfx', label: 'Effects volume', note: `${Math.round(s.sfx * 100)}%` },
    { id: 'difficulty', label: 'Difficulty', note: s.difficulty.toUpperCase() },
    { id: 'assists', label: 'Racing-line assist', note: s.assists ? 'ON' : 'OFF' },
    { id: 'back', label: 'Back', note: '' },
  ];
}

export function drawSettings(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawTitleBlock(ctx, width, 'SETTINGS', 'Difficulty moves the whole field, not just Vex.');
  drawMenuList(ctx, width / 2 - 260, 220, settingsItems(), state.menuIndex, { width: 520 });
  drawFooter(ctx, width, height, 'LEFT/RIGHT adjust · ENTER back');
}

export function updateSettings(input) {
  const items = settingsItems();
  const s = state.settings;
  const idx = state.menuIndex;
  const item = items[idx];
  const step = 0.1;
  if (item && (input.leftPressed || input.rightPressed)) {
    const dir = input.rightPressed ? 1 : -1;
    if (item.id === 'music') { s.music = Math.max(0, Math.min(1, s.music + dir * step)); setVolume('music', s.music); }
    if (item.id === 'sfx') { s.sfx = Math.max(0, Math.min(1, s.sfx + dir * step)); setVolume('sfx', s.sfx); }
    if (item.id === 'difficulty') {
      const order = ['easy', 'normal', 'hard'];
      const next = (order.indexOf(s.difficulty) + dir + order.length) % order.length;
      s.difficulty = order[next];
    }
    if (item.id === 'assists') s.assists = !s.assists;
    saveGame();
  }
  const picked = menuNavigate(items, { ...input, listX: 380, listY: 220 });
  if (picked && picked.id === 'back') gotoScreen('title');
  if (input.backPressed) gotoScreen('title');
}

export function difficultyScale() {
  return { easy: 0.94, normal: 1.0, hard: 1.05 }[state.settings.difficulty] ?? 1;
}
