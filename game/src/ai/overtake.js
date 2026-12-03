// Overtaking behaviour: an attacking car leaves the racing line toward
// the side with more room, commits for a moment, then tucks back in.
// Aggression from the driver's skill vector sets how early it commits.

export function overtakeOffset(car, carAhead, race) {
  const side = car.offset <= carAhead.offset ? -1 : 1;
  const commit = 0.55 + car.driver.skill.aggression * 0.45;
  const target = carAhead.offset + side * 0.62 * commit;
  if (car.driver.id === 'milo-hargreaves') return carAhead.offset + side * 0.3; // the rookie hovers, undecided
  void race;
  return Math.max(-1.05, Math.min(1.05, target));
}

export function overtakeSpeedBonus(car) {
  return car.state === 'attack' ? 1 + car.driver.skill.aggression * 0.02 : 1;
}
