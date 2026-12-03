// Web Audio hub: one context, three buses (engine, sfx, music) with the
// volumes from state.settings. All sound is synthesized — no audio files
// exist in the game, so nothing loads over the network.

import { state } from '../state.js';

let ctx = null;
let buses = null;

export function audioContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    buses = {
      engine: ctx.createGain(),
      sfx: ctx.createGain(),
      music: ctx.createGain(),
    };
    buses.engine.gain.value = 0.5;
    buses.sfx.gain.value = state.settings.sfx;
    buses.music.gain.value = state.settings.music * 0.6;
    buses.engine.connect(master);
    buses.sfx.connect(master);
    buses.music.connect(master);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function bus(name) {
  audioContext();
  return buses ? buses[name] : null;
}

export function setVolume(name, value) {
  if (!buses) return;
  if (name === 'sfx') buses.sfx.gain.value = value;
  if (name === 'music') buses.music.gain.value = value * 0.6;
}

export function now() {
  return ctx ? ctx.currentTime : 0;
}
