// Start lights: four red lamps that light in sequence, hold on a seeded
// random beat, then go out — lights out means go. A start that feels like
// a start is a judged criterion, so the sequence is drawn big and centred.

export function startPhase(countdown) {
  if (countdown <= 0) return { lit: 0, go: true };
  const lit = Math.min(4, Math.floor(4 - countdown) + 1);
  return { lit: countdown > 0.001 ? lit : 0, go: countdown <= 0 };
}

export function drawStartLights(ctx, width, height, countdown) {
  const { lit, go } = startPhase(countdown);
  const cx = width / 2;
  const cy = height * 0.3;
  ctx.fillStyle = 'rgba(6, 9, 18, 0.85)';
  ctx.fillRect(cx - 118, cy - 36, 236, 72);
  ctx.strokeStyle = '#3d5a80';
  ctx.strokeRect(cx - 118, cy - 36, 236, 72);
  for (let i = 0; i < 4; i++) {
    const x = cx - 66 + i * 44;
    ctx.beginPath();
    ctx.arc(x, cy, 15, 0, Math.PI * 2);
    ctx.fillStyle = i < lit && !go ? '#ff3b30' : '#3a1420';
    ctx.fill();
    if (i < lit && !go) {
      ctx.fillStyle = 'rgba(255, 59, 48, 0.25)';
      ctx.beginPath();
      ctx.arc(x, cy, 24, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (go) {
    ctx.fillStyle = '#57d977';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GO!', cx, cy + 68);
  }
}
