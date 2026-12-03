// The racing line over a segment list: for each segment, the lateral
// offset that sets up the next corner (outside on entry, clipping the
// apex, outside on exit) and the corner speed factor a driver of a given
// cornering skill can carry. Player assists draw the same line as a
// ghost ribbon when assists are on.

export function racingLineOffset(segment, driver) {
  const curve = segment.curve;
  if (Math.abs(curve) < 0.4) return 0;
  // Set up on the outside of the coming bend.
  const outside = curve > 0 ? -0.55 : 0.55;
  const skillBlend = driver ? 0.5 + driver.skill.cornering * 0.5 : 0.8;
  return outside * skillBlend;
}

export function cornerSpeedFactor(segment, corneringSkill) {
  const severity = Math.min(1, Math.abs(segment.curve) / 8);
  if (severity === 0) return 1;
  // A perfect driver still slows for a hairpin; a weaker one slows sooner
  // and deeper. Braking early is what the corners reward.
  const floor = 0.34 + corneringSkill * 0.3;
  return 1 - severity * (1 - floor);
}

export function nextCornerIn(segments, fromIndex, lookAhead = 40) {
  for (let i = 0; i < lookAhead; i++) {
    const s = segments[(fromIndex + i) % segments.length];
    if (Math.abs(s.curve) > 1.5) return { segmentsAway: i, curve: s.curve };
  }
  return null;
}
