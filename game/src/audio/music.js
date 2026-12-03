// Procedural music: a slow harbour-noir loop — a minor bass pulse, a
// sparse piano-ish pluck melody from a seeded pattern and a soft pad.
// Menus play it quietly; races duck it under the engine.

import { audioContext, bus } from './audio.js';
import { mulberry32 } from '../rng.js';

let timer = null;
let step = 0;
const SCALE = [0, 3, 5, 7, 10, 12, 15];
const ROOT = 110; // A2

function noteFreq(semi) {
  return ROOT * Math.pow(2, semi / 12);
}

function pluck(freq, vol) {
  const ctx = audioContext();
  const out = bus('music');
  if (!ctx || !out) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
  osc.connect(g);
  g.connect(out);
  osc.start(t);
  osc.stop(t + 0.55);
}

function bass(freq) {
  const ctx = audioContext();
  const out = bus('music');
  if (!ctx || !out) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.34, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
  osc.connect(g);
  g.connect(out);
  osc.start(t);
  osc.stop(t + 0.45);
}

export function startMusic() {
  if (timer) return;
  audioContext();
  const rng = mulberry32(4242);
  const melody = Array.from({ length: 32 }, () => (rng() > 0.55 ? SCALE[Math.floor(rng() * SCALE.length)] + 12 : -1));
  timer = setInterval(() => {
    const s = step % 32;
    if (s % 4 === 0) bass(noteFreq([0, 0, -4, -2][Math.floor(s / 8) % 4]));
    const m = melody[s];
    if (m >= 0) pluck(noteFreq(m), 0.16);
    step += 1;
  }, 240);
}

export function stopMusic() {
  if (timer) clearInterval(timer);
  timer = null;
}
