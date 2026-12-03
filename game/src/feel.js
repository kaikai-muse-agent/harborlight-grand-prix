// Game feel: the small feedbacks that make speed and contact readable —
// camera shake decay, hit-stop on a hard scrape, speed-based vibration
// and the flash frames on a nitro fire. Kept in one file so the whole
// feel budget can be tuned in one place.

export function makeFeel() {
  return { shake: 0, hitStop: 0, flash: 0, vibration: 0 };
}

export function addShake(feel, amount) {
  feel.shake = Math.min(1.4, feel.shake + amount);
}

export function updateFeel(feel, race, dt) {
  feel.shake = Math.max(0, feel.shake - dt * 2.6);
  feel.hitStop = Math.max(0, feel.hitStop - dt);
  feel.flash = Math.max(0, feel.flash - dt * 3.2);
  const speedT = race.speed / race.maxSpeed;
  feel.vibration = speedT * speedT * 1.6;
  // The race object carries its own shake from collisions; merge them.
  race.cameraShake = Math.max(0, (race.cameraShake ?? 0) - dt * 2.2);
  return feel;
}

export function shakeOffset(feel, race, time) {
  const total = feel.shake + (race.cameraShake ?? 0) + feel.vibration * 0.12;
  if (total <= 0.01) return { x: 0, y: 0 };
  return {
    x: Math.sin(time * 61.7) * total * 5,
    y: Math.cos(time * 55.3) * total * 4,
  };
}

export function onScrape(feel, severity) {
  if (severity === 'hit') {
    addShake(feel, 0.55);
    feel.hitStop = Math.max(feel.hitStop, 0.045);
  } else if (severity === 'scrape') {
    addShake(feel, 0.22);
  }
}

export function onNitroFire(feel) {
  feel.flash = 0.65;
  addShake(feel, 0.16);
}
