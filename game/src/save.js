// Career persistence in localStorage: credits, the upgrade tree, cup
// progress, records and achievements survive between visits. A hosted
// build that forbids storage still runs — saving simply no-ops.

import { state } from './state.js';

const SAVE_KEY = 'harborlight-gp-save-v1';

export function saveGame() {
  try {
    const data = {
      carId: state.carId,
      upgrades: state.upgrades,
      credits: state.credits,
      records: state.records,
      achievements: state.achievements,
      settings: state.settings,
      cupStandings: state.cupStandings,
      cupRaceIndex: state.cupRaceIndex,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable (private mode, hosted sandbox): play on unsaved.
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.carId) state.carId = data.carId;
    if (data.upgrades) state.upgrades = data.upgrades;
    if (typeof data.credits === 'number') state.credits = data.credits;
    if (data.records) state.records = data.records;
    if (data.achievements) state.achievements = data.achievements;
    if (data.settings) state.settings = { ...state.settings, ...data.settings };
    if (Array.isArray(data.cupStandings)) state.cupStandings = data.cupStandings;
    if (typeof data.cupRaceIndex === 'number') state.cupRaceIndex = data.cupRaceIndex;
    return true;
  } catch {
    return false;
  }
}

export function wipeSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Nothing to wipe.
  }
}
