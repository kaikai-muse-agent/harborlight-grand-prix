// Lighting conditions per track (dusk, night, dawn) plus the ambient
// dimming that ties sky, skyline and road together. Endless mode slowly
// cycles the light so a long run visibly passes through the night.

export const LIGHTING = {
  dusk: { sky: 'dusk', ambient: 0.92, lampGlow: 0.8 },
  night: { sky: 'night', ambient: 0.78, lampGlow: 1.0 },
  dawn: { sky: 'dawn', ambient: 0.97, lampGlow: 0.45 },
};

export function lightingFor(track) {
  return LIGHTING[track.lighting] ?? LIGHTING.dusk;
}

export function endlessLightingAt(elapsedSeconds) {
  const cycle = (elapsedSeconds % 240) / 240;
  if (cycle < 0.4) return 'dusk';
  if (cycle < 0.75) return 'night';
  return 'dawn';
}

export function drawAmbientShade(ctx, width, height, lighting) {
  const a = 1 - (lighting?.ambient ?? 1);
  if (a <= 0.01) return;
  ctx.fillStyle = `rgba(4, 8, 20, ${a * 0.55})`;
  ctx.fillRect(0, 0, width, height);
}
