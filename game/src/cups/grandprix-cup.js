// THE GRAND PRIX CUP — the long championship: all six tracks, the
// season's main event, unlocked after the Harborlight Cup is finished.

export const grandprixCup = {
  id: 'grandprix-cup',
  name: 'Grand Prix Cup',
  tagline: 'Six races, every corner of the harbour, one champion.',
  races: [
    { trackId: 'harbor-dusk', laps: 3 },
    { trackId: 'container-maze', laps: 3 },
    { trackId: 'crane-yard', laps: 4 },
    { trackId: 'fog-lighthouse', laps: 3 },
    { trackId: 'rain-dock', laps: 3 },
    { trackId: 'harbor-night', laps: 4 },
  ],
  points: [10, 8, 6, 5, 4, 3, 2, 1],
  prize: 1600,
};
