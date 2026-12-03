// Lap and sector records per track, kept in state.records and shown on the
// records screen. A record only counts when the lap was completed cleanly
// through every checkpoint in order (physics/checkpoints.js).

import { state } from './state.js';

export function formatTime(seconds) {
  if (!seconds || seconds <= 0) return '--:--.---';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds * 1000) % 1000);
  return `${m}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function formatDelta(seconds) {
  if (!seconds) return '';
  const sign = seconds < 0 ? '-' : '+';
  return `${sign}${Math.abs(seconds).toFixed(2)}`;
}

export function recordLap(trackId, lapTime, sectorTimes) {
  const rec = state.records[trackId] ?? { best: 0, laps: [], sectors: [] };
  rec.laps.push(lapTime);
  if (!rec.best || lapTime < rec.best) rec.best = lapTime;
  sectorTimes.forEach((t, i) => {
    if (!rec.sectors[i] || t < rec.sectors[i]) rec.sectors[i] = t;
  });
  state.records[trackId] = rec;
  return rec;
}

export function bestLapFor(trackId) {
  return state.records[trackId]?.best ?? 0;
}

export function bestSectorsFor(trackId) {
  return state.records[trackId]?.sectors ?? [];
}

export function totalRaces(records) {
  return Object.values(records).reduce((sum, r) => sum + r.laps.length, 0);
}
