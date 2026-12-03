// Car drawing: a rear three-quarter silhouette per body family (hatch,
// coupe, tourer), painted from the car's livery — body colour, stripe
// layout, lamp colour — with brake lights that flare under braking and a
// name plate so rivals are identifiable in a screenshot.

import { shade } from '../palette.js';
import { STRIPE } from '../cars/carPaint.js';

export function drawCar(ctx, x, y, w, paint, opts = {}) {
  const h = w * 0.44;
  const body = paint.body;
  const dark = shade(body, 0.62);
  const light = shade(body, 1.25);
  ctx.save();
  ctx.translate(x, y);
  if (opts.angle) ctx.rotate(opts.angle * 0.35);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, h * 0.46, w * 0.52, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body shell by silhouette.
  ctx.fillStyle = body;
  ctx.beginPath();
  if (opts.silhouette === 'coupe') {
    ctx.moveTo(-w * 0.5, h * 0.34);
    ctx.quadraticCurveTo(-w * 0.52, -h * 0.1, -w * 0.3, -h * 0.18);
    ctx.quadraticCurveTo(-w * 0.16, -h * 0.52, w * 0.1, -h * 0.5);
    ctx.quadraticCurveTo(w * 0.34, -h * 0.46, w * 0.44, -h * 0.12);
    ctx.quadraticCurveTo(w * 0.52, h * 0.05, w * 0.5, h * 0.34);
  } else if (opts.silhouette === 'tourer') {
    ctx.moveTo(-w * 0.52, h * 0.36);
    ctx.quadraticCurveTo(-w * 0.54, -h * 0.2, -w * 0.36, -h * 0.26);
    ctx.quadraticCurveTo(-w * 0.2, -h * 0.5, w * 0.16, -h * 0.48);
    ctx.quadraticCurveTo(w * 0.4, -h * 0.44, w * 0.5, -h * 0.05);
    ctx.quadraticCurveTo(w * 0.54, h * 0.12, w * 0.52, h * 0.36);
  } else {
    ctx.moveTo(-w * 0.5, h * 0.36);
    ctx.quadraticCurveTo(-w * 0.52, -h * 0.28, -w * 0.3, -h * 0.34);
    ctx.quadraticCurveTo(-w * 0.14, -h * 0.52, w * 0.2, -h * 0.5);
    ctx.quadraticCurveTo(w * 0.44, -h * 0.46, w * 0.5, -h * 0.02);
    ctx.quadraticCurveTo(w * 0.52, h * 0.16, w * 0.5, h * 0.36);
  }
  ctx.closePath();
  ctx.fill();
  // Glasshouse.
  ctx.fillStyle = 'rgba(12, 18, 32, 0.92)';
  ctx.beginPath();
  ctx.moveTo(-w * 0.28, -h * 0.3);
  ctx.quadraticCurveTo(0, -h * 0.47, w * 0.24, -h * 0.42);
  ctx.lineTo(w * 0.2, -h * 0.16);
  ctx.lineTo(-w * 0.24, -h * 0.14);
  ctx.closePath();
  ctx.fill();
  // Livery stripe.
  ctx.fillStyle = paint.accent;
  if (paint.stripe === STRIPE.CENTRE) ctx.fillRect(-w * 0.07, -h * 0.16, w * 0.14, h * 0.5);
  if (paint.stripe === STRIPE.SIDE) ctx.fillRect(-w * 0.5, h * 0.08, w, h * 0.1);
  if (paint.stripe === STRIPE.ROOF) ctx.fillRect(-w * 0.2, -h * 0.5, w * 0.4, h * 0.07);
  if (paint.stripe === STRIPE.CHEVRON) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.3, h * 0.3);
    ctx.lineTo(0, h * 0.02);
    ctx.lineTo(w * 0.3, h * 0.3);
    ctx.lineTo(w * 0.3, h * 0.38);
    ctx.lineTo(0, h * 0.1);
    ctx.lineTo(-w * 0.3, h * 0.38);
    ctx.closePath();
    ctx.fill();
  }
  // Rear panel shading and lamps.
  ctx.fillStyle = dark;
  ctx.fillRect(-w * 0.5, h * 0.3, w, h * 0.09);
  const brake = opts.braking ? 1 : 0.45;
  ctx.fillStyle = `rgba(255, 60, 50, ${brake})`;
  ctx.fillRect(-w * 0.44, h * 0.16, w * 0.2, h * 0.09);
  ctx.fillRect(w * 0.24, h * 0.16, w * 0.2, h * 0.09);
  ctx.fillStyle = paint.lamp;
  ctx.globalAlpha = 0.55;
  ctx.fillRect(-w * 0.44, h * 0.16, w * 0.2, h * 0.03);
  ctx.fillRect(w * 0.24, h * 0.16, w * 0.2, h * 0.03);
  ctx.globalAlpha = 1;
  // Wheels.
  ctx.fillStyle = '#0b0e14';
  ctx.fillRect(-w * 0.5, h * 0.3, w * 0.16, h * 0.18);
  ctx.fillRect(w * 0.34, h * 0.3, w * 0.16, h * 0.18);
  // Name plate.
  if (opts.namePlate && w > 130) {
    ctx.fillStyle = 'rgba(8, 12, 24, 0.82)';
    const label = opts.namePlate;
    ctx.font = `bold ${Math.max(9, w * 0.085)}px sans-serif`;
    const tw = ctx.measureText(label).width + 10;
    ctx.fillRect(-tw / 2, -h * 0.74, tw, Math.max(13, w * 0.12));
    ctx.fillStyle = '#f2ead8';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, -h * 0.74 + Math.max(10, w * 0.095));
  }
  void light;
  ctx.restore();
}

export function drawPlayerCar(ctx, width, height, race) {
  const speedT = race.speed / race.maxSpeed;
  const w = 272 + speedT * 8;
  const bounce = Math.sin(race.raceTime * 31) * (1 + speedT * 2.2);
  const x = width / 2 + race.playerX * width * 0.31;
  const y = height * 0.845 + bounce * 0.4;
  drawCar(ctx, x, y, w, race.car.paint, {
    silhouette: race.car.silhouette,
    braking: race.brakingNow,
    angle: race.driftAngle,
  });
  return { x, y, w };
}
