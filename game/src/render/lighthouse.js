// The harbour lighthouse: a tall striped tower whose beam sweeps the sky
// on a fixed period. It is a track prop on Harbor Dusk and Fog Lighthouse
// and the game's logo mark on the title screen.

export function drawLighthouse(ctx, x, y, scale, time, lighting) {
  const s = scale;
  ctx.save();
  ctx.translate(x, y);
  // Beam first, behind the tower: two soft wedges rotating with time.
  const angle = (time * 0.35) % (Math.PI * 2);
  ctx.save();
  ctx.translate(0, -118 * s);
  ctx.rotate(Math.sin(angle) * 0.5);
  const beamAlpha = lighting === 'day' ? 0.05 : 0.16;
  const grad = ctx.createLinearGradient(0, 0, 340 * s, 0);
  grad.addColorStop(0, `rgba(255, 240, 190, ${beamAlpha})`);
  grad.addColorStop(1, 'rgba(255, 240, 190, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(340 * s, -34 * s);
  ctx.lineTo(340 * s, 34 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Tower.
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-13 * s, 0);
  ctx.lineTo(-9 * s, -104 * s);
  ctx.lineTo(9 * s, -104 * s);
  ctx.lineTo(13 * s, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c8433c';
  ctx.fillRect(-11.4 * s, -30 * s, 22.8 * s, 13 * s);
  ctx.fillRect(-10.2 * s, -66 * s, 20.4 * s, 13 * s);
  ctx.fillStyle = '#141a28';
  ctx.fillRect(-11 * s, -118 * s, 22 * s, 14 * s);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(-6 * s, -114 * s, 12 * s, 7 * s);
  ctx.fillStyle = '#141a28';
  ctx.beginPath();
  ctx.moveTo(-13 * s, -118 * s);
  ctx.lineTo(0, -130 * s);
  ctx.lineTo(13 * s, -118 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
