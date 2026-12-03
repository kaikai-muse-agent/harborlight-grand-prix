// THE HARBORLIGHT CUP — the headline championship: four races across the
// harbour, points 10-8-6-5-4-3-2-1, Vex Marlowe's home cup.

export const harborlightCup = {
  id: 'harborlight-cup',
  name: 'Harborlight Cup',
  tagline: 'Four harbour races. The lighthouse sees all of them.',
  races: [
    { trackId: 'harbor-dusk', laps: 3 },
    { trackId: 'crane-yard', laps: 4 },
    { trackId: 'rain-dock', laps: 3 },
    { trackId: 'harbor-night', laps: 3 },
  ],
  points: [10, 8, 6, 5, 4, 3, 2, 1],
  prize: 900,
};
