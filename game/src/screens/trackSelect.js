// Track and cup-race selection. In championship mode this screen shows
// the cup card with the next race; in time trial it lists all six tracks
// with their character (surface, light, weather, laps) before a race.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { TRACKS, trackById, cupById } from '../registries.js';
import { currentCupRace } from '../modes/championship.js';
import { drawMenuBackground, drawTitleBlock, drawMenuList, menuNavigate, drawFooter } from './menuKit.js';
import { buildMinimapPath } from '../render/minimap.js';
import { buildTrack } from '../tracks/trackBuilder.js';

const minimapCache = new Map();
function minimapFor(track) {
  if (!minimapCache.has(track.id)) {
    minimapCache.set(track.id, buildMinimapPath(buildTrack(track, 99)));
  }
  return minimapCache.get(track.id);
}

export function drawTrackSelect(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  if (state.mode === 'championship') {
    const cup = cupById(state.cupId);
    const next = currentCupRace();
    drawTitleBlock(ctx, width, cup.name.toUpperCase(), cup.tagline);
    if (!next) {
      ctx.textAlign = 'center';
      ctx.fillStyle = PALETTE.ui.text;
      ctx.font = '20px sans-serif';
      ctx.fillText('The cup is finished — see the final standings.', width / 2, 300);
      return;
    }
    const track = trackById(next.trackId);
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(`Race ${state.cupRaceIndex + 1} of ${cup.races.length}: ${track.name}`, width / 2, 220);
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '17px sans-serif';
    ctx.fillText(`${track.tagline} · ${next.laps} laps · ${track.surface} · ${track.lighting} · ${track.weather}`, width / 2, 252);
    const mm = minimapFor(track);
    ctx.save();
    ctx.translate(width / 2 - 190, 300);
    ctx.strokeStyle = '#e8e4da';
    ctx.lineWidth = 4;
    const sx = 380 / Math.max(1, mm.maxX - mm.minX);
    const sy = 240 / Math.max(1, mm.maxY - mm.minY);
    const s = Math.min(sx, sy);
    ctx.beginPath();
    mm.points.forEach((p, i) => {
      const x = (p.x - mm.minX) * s;
      const y = (p.y - mm.minY) * s;
      return i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    drawFooter(ctx, width, height, 'ENTER to the race brief · ESC back');
    return;
  }
  drawTitleBlock(ctx, width, 'CHOOSE A TRACK', 'Time trial — three laps against your ghost.');
  const items = TRACKS.map((t) => ({
    id: t.id,
    label: t.name,
    note: `${t.laps} laps · ${t.surface} · ${t.lighting} · ${t.weather}`,
  }));
  drawMenuList(ctx, width / 2 - 320, 220, items, state.menuIndex, { width: 640 });
  const track = TRACKS[state.menuIndex];
  if (track) {
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '16px sans-serif';
    ctx.fillText(track.tagline, width / 2, 540);
  }
  drawFooter(ctx, width, height, 'ENTER select · ESC back');
}

export function updateTrackSelect(input) {
  if (state.mode === 'championship') {
    if (input.confirmPressed) gotoScreen('raceBrief');
    if (input.backPressed) gotoScreen('title');
    return;
  }
  const items = TRACKS.map((t) => ({ id: t.id, label: t.name }));
  const picked = menuNavigate(items, { ...input, listX: 320, listY: 220 });
  if (picked) {
    state.trackId = picked.id;
    gotoScreen('raceBrief');
  }
  if (input.backPressed) gotoScreen('title');
}
