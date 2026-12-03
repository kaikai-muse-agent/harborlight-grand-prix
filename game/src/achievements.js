// Achievement definitions and unlock checks. Each achievement is a small
// named milestone the results and records screens can point at; unlocking
// one pays a small credit bonus so progress is never purely cosmetic.

import { state } from './state.js';
import { saveGame } from './save.js';

export const ACHIEVEMENTS = [
  { id: 'first-win', name: 'First Light', text: 'Win any race', reward: 150 },
  { id: 'beat-vex', name: 'Harbour Settled', text: 'Beat Vex Marlowe in a race', reward: 300 },
  { id: 'drift-10', name: 'Sideways Ten', text: 'Hold one drift for 10 seconds total', reward: 120 },
  { id: 'nitro-full', name: 'Full Tanks', text: 'Fill all three nitro segments', reward: 100 },
  { id: 'clean-lap', name: 'No Scrape', text: 'Finish a lap without leaving the road', reward: 140 },
  { id: 'cup-winner', name: 'Harborlight Champion', text: 'Win a cup on points', reward: 500 },
  { id: 'night-owl', name: 'Night Owl', text: 'Win a race on a night track', reward: 180 },
  { id: 'rain-master', name: 'Rain Master', text: 'Win a race in the rain', reward: 220 },
  { id: 'sector-purple', name: 'Purple Sector', text: 'Beat your best sector time', reward: 90 },
  { id: 'top-speed', name: 'Harbour Velocity', text: 'Reach 238 km/h', reward: 110 },
];

export function unlock(id) {
  if (state.achievements[id]) return null;
  const def = ACHIEVEMENTS.find((a) => a.id === id);
  if (!def) return null;
  state.achievements[id] = true;
  state.credits += def.reward;
  saveGame();
  return def;
}

export function achievementCount() {
  return Object.keys(state.achievements).length;
}

export function checkRaceAchievements(race, playerResult) {
  const unlocked = [];
  const push = (id) => {
    const def = unlock(id);
    if (def) unlocked.push(def);
  };
  if (playerResult.place === 1) push('first-win');
  const vex = race.cars.find((c) => c.driver.id === 'vex-marlowe');
  if (vex && playerResult.place < vex.place) push('beat-vex');
  if (race.driftTime >= 10) push('drift-10');
  if (race.nitro >= 0.999) push('nitro-full');
  if (race.track.weather === 'rain' && playerResult.place === 1) push('rain-master');
  if (race.track.lighting === 'night' && playerResult.place === 1) push('night-owl');
  return unlocked;
}
