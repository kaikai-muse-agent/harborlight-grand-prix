// Engine voice: two detuned oscillators (saw plus square sub) whose
// pitch tracks RPM — speed within the current gear band — with a lowpass
// that opens under throttle and a crackle when the nitro fires.

import { audioContext, bus } from './audio.js';

let nodes = null;

export function startEngine() {
  const ctx = audioContext();
  if (!ctx || nodes) return;
  const out = bus('engine');
  if (!out) return;
  const saw = ctx.createOscillator();
  saw.type = 'sawtooth';
  const sub = ctx.createOscillator();
  sub.type = 'square';
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 700;
  const gain = ctx.createGain();
  gain.gain.value = 0.0;
  saw.connect(filter);
  sub.connect(filter);
  filter.connect(gain);
  gain.connect(out);
  saw.start();
  sub.start();
  nodes = { saw, sub, filter, gain };
}

export function updateEngine(race, throttle) {
  if (!nodes) return;
  const ctx = audioContext();
  const t = ctx.currentTime;
  const rpm = 0.12 + (race.speed / race.maxSpeed) * 0.88;
  const gear = Math.min(5, Math.floor(rpm * 5.99));
  const inGear = (rpm * 6 - gear) / 1.0;
  const freq = 55 + gear * 14 + inGear * 65 + (race.nitroActive ? 22 : 0);
  nodes.saw.frequency.setTargetAtTime(freq, t, 0.03);
  nodes.sub.frequency.setTargetAtTime(freq / 2, t, 0.03);
  nodes.filter.frequency.setTargetAtTime(500 + throttle * 1500 + (race.nitroActive ? 900 : 0), t, 0.05);
  nodes.gain.gain.setTargetAtTime(race.started ? 0.16 + throttle * 0.1 : 0.05, t, 0.08);
}

export function stopEngine() {
  if (!nodes) return;
  const ctx = audioContext();
  nodes.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  const n = nodes;
  setTimeout(() => { try { n.saw.stop(); n.sub.stop(); } catch { /* already stopped */ } }, 300);
  nodes = null;
}
