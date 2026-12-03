// Race brief: the last screen before the grid — track, car, the field of
// named rivals with their personalities, and the weather note that
// changes how the first corner should be driven.

import { state, gotoScreen } from '../state.js';
import { PALETTE } from '../palette.js';
import { trackById, carById, DRIVERS, cupById } from '../registries.js';
import { currentCupRace } from '../modes/championship.js';
import { weatherGripNote } from '../weather.js';
import { rubberBandDescription } from '../ai/rubberBand.js';
import { drawMenuBackground, drawTitleBlock, drawFooter } from './menuKit.js';

export function briefTrack() {
  if (state.mode === 'championship') {
    const next = currentCupRace();
    if (next) return trackById(next.trackId);
  }
  if (state.mode === 'rivalDuel' || state.mode === 'endless') return trackById('harbor-dusk');
  return trackById(state.trackId);
}

export function drawRaceBrief(ctx, width, height, time) {
  drawMenuBackground(ctx, width, height, time);
  const track = briefTrack();
  const car = carById(state.carId);
  drawTitleBlock(ctx, width, track.name.toUpperCase(), track.tagline);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = '18px sans-serif';
  const laps = state.mode === 'championship' ? (currentCupRace()?.laps ?? track.laps) : track.laps;
  ctx.fillText(`${laps} laps · surface ${track.surface} · light ${track.lighting} · weather ${track.weather}`, width / 2, 168);
  const note = weatherGripNote(track);
  if (note) {
    ctx.fillStyle = PALETTE.ui.accent;
    ctx.fillText(note, width / 2, 196);
  }
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.font = '14px sans-serif';
  ctx.fillText(rubberBandDescription(), width / 2, 222);
  ctx.fillText(`Your car: ${car.name} — top ${Math.round(car.topSpeed / 50)} km/h, grip ${Math.round(car.grip * 100)}%`, width / 2, 246);

  // The field.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ui.text;
  ctx.font = 'bold 19px sans-serif';
  const field = state.mode === 'timeTrial' ? [] : state.mode === 'rivalDuel' ? DRIVERS.slice(0, 1) : DRIVERS;
  ctx.fillText(state.mode === 'timeTrial' ? 'SOLO — JUST YOU AND THE GHOST' : 'THE FIELD', 240, 300);
  field.forEach((d, i) => {
    const y = 334 + i * 34;
    ctx.fillStyle = d.paint.body;
    ctx.fillRect(240, y - 13, 14, 14);
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(d.name, 268, y);
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '14px sans-serif';
    ctx.fillText(`${d.carName} — ${d.tagline}`, 470, y);
  });
  if (state.mode === 'championship') {
    ctx.fillStyle = PALETTE.ui.accent;
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`${cupById(state.cupId).name} · Race ${state.cupRaceIndex + 1}`, 240, 334 + field.length * 34 + 16);
  }
  drawFooter(ctx, width, height, 'ENTER — to the grid · C — change car · ESC back');
}

export function updateRaceBrief(input, startRace) {
  if (input.confirmPressed) startRace();
  if (input.carPressed) gotoScreen('carSelect');
  if (input.backPressed) gotoScreen(state.mode === 'championship' || state.mode === 'timeTrial' ? 'trackSelect' : 'title');
}
