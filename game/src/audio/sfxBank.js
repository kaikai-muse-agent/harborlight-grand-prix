// One-shot synthesized effects: countdown beeps, the go tone, scrape
// noise, the nitro whoosh, a checkpoint chime and the finish fanfare
// arpeggio. Each is a few oscillators or a noise burst — no samples.

import { audioContext, bus } from './audio.js';

function tone(freq, dur, type = 'sine', vol = 0.3, when = 0, slideTo = 0) {
  const ctx = audioContext();
  const out = bus('sfx');
  if (!ctx || !out) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g);
  g.connect(out);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur, vol, freq) {
  const ctx = audioContext();
  const out = bus('sfx');
  if (!ctx || !out) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.value = vol;
  src.connect(filter);
  filter.connect(g);
  g.connect(out);
  src.start();
}

export const sfx = {
  beep() { tone(440, 0.16, 'square', 0.22); },
  go() { tone(880, 0.42, 'square', 0.26); },
  scrape() { noise(0.18, 0.3, 2400); },
  hit() { noise(0.3, 0.42, 500); tone(90, 0.25, 'sine', 0.4); },
  nitro() { noise(0.55, 0.3, 900); tone(220, 0.5, 'sawtooth', 0.1, 0, 660); },
  checkpoint() { tone(660, 0.1, 'sine', 0.2); tone(990, 0.14, 'sine', 0.2, 0.07); },
  lap() { tone(523, 0.12, 'triangle', 0.24); tone(784, 0.2, 'triangle', 0.24, 0.09); },
  buy() { tone(740, 0.09, 'square', 0.18); tone(1180, 0.16, 'square', 0.18, 0.06); },
  denied() { tone(160, 0.18, 'square', 0.2); },
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.24, 'triangle', 0.26, i * 0.11));
  },
  driftLoop() { noise(0.12, 0.1, 1500); },
};
