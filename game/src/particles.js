// Particle system: drift smoke, nitro flame, scrape sparks, rain streaks
// and spray. One pooled array, each particle a plain record; emitters are
// called from the race update, drawing from screens/race.js.

const MAX_PARTICLES = 900;

export function makeParticles() {
  return { list: [] };
}

function spawn(sys, p) {
  if (sys.list.length >= MAX_PARTICLES) sys.list.shift();
  sys.list.push(p);
}

export function emitDriftSmoke(sys, x, y, scale, dt, drifting) {
  if (!drifting) return;
  for (let i = 0; i < 3; i++) {
    spawn(sys, {
      kind: 'smoke', x: x + (Math.random() - 0.5) * 60 * scale, y: y + 8 * scale,
      vx: (Math.random() - 0.5) * 30, vy: -30 - Math.random() * 40,
      life: 0.9, age: Math.random() * 0.2, size: (10 + Math.random() * 16) * scale,
    });
  }
  void dt;
}

export function emitNitroFlame(sys, x, y, scale) {
  for (let i = 0; i < 4; i++) {
    spawn(sys, {
      kind: 'flame', x: x + (Math.random() - 0.5) * 26 * scale, y: y + 16 * scale,
      vx: (Math.random() - 0.5) * 20, vy: 130 + Math.random() * 90,
      life: 0.32, age: 0, size: (9 + Math.random() * 10) * scale,
    });
  }
}

export function emitSparks(sys, x, y, scale) {
  for (let i = 0; i < 7; i++) {
    spawn(sys, {
      kind: 'spark', x, y,
      vx: (Math.random() - 0.5) * 260 * scale, vy: -Math.random() * 190 * scale,
      life: 0.4, age: 0, size: 2.4 * scale,
    });
  }
}

export function emitSpray(sys, x, y, scale) {
  spawn(sys, {
    kind: 'spray', x: x + (Math.random() - 0.5) * 90 * scale, y,
    vx: (Math.random() - 0.5) * 60, vy: -50 - Math.random() * 60,
    life: 0.5, age: 0, size: (6 + Math.random() * 8) * scale,
  });
}

export function updateParticles(sys, dt) {
  const list = sys.list;
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.age += dt;
    if (p.age >= p.life) { list.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.kind === 'spark') p.vy += 620 * dt;
    if (p.kind === 'smoke') p.size += 26 * dt;
  }
}

export function drawParticles(ctx, sys) {
  for (const p of sys.list) {
    const t = 1 - p.age / p.life;
    if (p.kind === 'smoke') {
      ctx.fillStyle = `rgba(210, 214, 224, ${0.34 * t})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'flame') {
      ctx.fillStyle = t > 0.55 ? `rgba(255, 190, 80, ${t})` : `rgba(255, 110, 50, ${t})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * t + 1, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = `rgba(255, 214, 120, ${t})`;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    } else if (p.kind === 'spray') {
      ctx.fillStyle = `rgba(170, 200, 235, ${0.4 * t})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
