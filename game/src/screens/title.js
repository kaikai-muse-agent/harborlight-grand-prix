// Title screen: the lighthouse mark, the game's name and the main menu —
// championship cups, a race against Vex, time trial, the garage, and the
// honest counts of what the game contains (tracks, cars, drivers, parts).

import { state, gotoScreen } from '../state.js';
import { TRACKS, CARS, DRIVERS, CUPS } from '../registries.js';
import { ALL_PARTS } from '../upgrades/upgradeTree.js';
import { drawMenuBackground, drawMenuList, menuNavigate, drawFooter, drawCredits } from './menuKit.js';
import { drawLighthouse } from '../render/lighthouse.js';
import { startCup } from '../modes/championship.js';

export function titleItems() {
  return [
    { id: 'cup', label: 'Championship — Harborlight Cup', note: `${CUPS[0].races.length} races` },
    { id: 'grandprix', label: 'Championship — Grand Prix Cup', note: `${CUPS[1].races.length} races` },
    { id: 'stormfront', label: 'Championship — Stormfront Cup', note: `${CUPS[2].races.length} races` },
    { id: 'duel', label: 'Rival Duel — You vs Vex Marlowe', note: '600 CR' },
    { id: 'timetrial', label: 'Time Trial', note: 'beat your ghost' },
    { id: 'endless', label: 'Endless Harbour', note: 'no finish line' },
    { id: 'garage', label: 'Garage & Cars', note: `${ALL_PARTS.length} parts` },
    { id: 'records', label: 'Records & Achievements', note: '' },
    { id: 'howto', label: 'How to Race', note: '' },
    { id: 'settings', label: 'Settings', note: '' },
  ];
}

export function drawTitle(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  drawLighthouse(ctx, width * 0.5, 208, 0.9, time, 'dusk');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5a524';
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText('HARBORLIGHT GRAND PRIX', width / 2, 268);
  ctx.fillStyle = '#9db2cc';
  ctx.font = '17px sans-serif';
  ctx.fillText(
    `${TRACKS.length} tracks · ${CARS.length} cars · ${DRIVERS.length} named rivals · ${ALL_PARTS.length}-part upgrade tree · drift-charged nitro`,
    width / 2, 296,
  );
  drawCredits(ctx, width);
  drawMenuList(ctx, width / 2 - 300, 356, titleItems(), state.menuIndex, { width: 600, rowH: 34 });
  drawFooter(ctx, width, height, 'Arrows / WASD to drive · SPACE drift · SHIFT nitro · ENTER select');
}

export function updateTitle(input) {
  const items = titleItems();
  const picked = menuNavigate(items, { ...input, listX: 340, listY: 356 });
  if (!picked) return;
  if (picked.id === 'cup') { startCup('harborlight-cup'); gotoScreen('trackSelect'); }
  if (picked.id === 'grandprix') { startCup('grandprix-cup'); gotoScreen('trackSelect'); }
  if (picked.id === 'stormfront') { startCup('stormfront-cup'); gotoScreen('trackSelect'); }
  if (picked.id === 'duel') { state.mode = 'rivalDuel'; gotoScreen('raceBrief'); }
  if (picked.id === 'timetrial') { state.mode = 'timeTrial'; gotoScreen('trackSelect'); }
  if (picked.id === 'endless') { state.mode = 'endless'; gotoScreen('raceBrief'); }
  if (picked.id === 'garage') gotoScreen('garage');
  if (picked.id === 'records') gotoScreen('records');
  if (picked.id === 'howto') gotoScreen('howto');
  if (picked.id === 'settings') gotoScreen('settings');
}
