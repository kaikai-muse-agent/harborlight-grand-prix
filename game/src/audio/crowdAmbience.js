// Crowd ambience near the start/finish straight: filtered noise swells
// as the player's car passes the grandstand segments and cheers on the
// final lap. Synthesized, like everything else in the audio folder.

import { audioContext, bus } from './audio.js';

let nodes = null;

export function startCrowd() {
  const ctx = audioContext();
  if (!ctx || nodes) return;
  const out = bus('sfx');
  if (!out) return;
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let v = 0;
  for (let i = 0; i < len; i++) {
    v = v * 0.98 + (Math.random() * 2 - 1) * 0.02;
    data[i] = v * 8;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 800;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(out);
  src.start();
  nodes = { src, gain };
}

export function updateCrowd(race) {
  if (!nodes) return;
  const ctx = audioContext();
  const nearStart = race.position < race.trackLength * 0.08 || race.position > race.trackLength * 0.94;
  const finalLap = race.lap === race.totalLaps;
  const target = nearStart ? (finalLap ? 0.24 : 0.13) : 0.02;
  nodes.gain.gain.setTargetAtTime(target, ctx.currentTime, 0.4);
}

export function stopCrowd() {
  if (!nodes) return;
  try { nodes.src.stop(); } catch { /* already stopped */ }
  nodes = null;
}
