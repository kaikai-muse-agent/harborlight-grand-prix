// Pseudo-3D projection core, written in-house on the classic segment
// method: the road is a list of equal segments, each projected with one
// division (scale = cameraDepth / (z - cameraZ)). Rendering walks from
// the farthest visible segment back toward the camera, clipping each
// segment against the highest screen line drawn so far so hills hide
// what is behind them. Curves never exist as geometry: each segment adds
// a sideways offset that accumulates down the road.

import { CONFIG, cameraDepthFor } from '../config.js';

export function project(segment, cameraX1, cameraX2, cameraY, cameraZ, width, height, fovKick = 0) {
  const fov = CONFIG.fieldOfView + fovKick * 14;
  const depth = cameraDepthFor(fov);
  const points = [
    [segment.p1, cameraX1],
    [segment.p2, cameraX2],
  ];
  for (const [p, cameraX] of points) {
    const cz = p.world.z - cameraZ;
    p.camera.x = (p.world.x ?? 0) - cameraX;
    p.camera.y = p.world.y - cameraY;
    p.camera.z = cz;
    p.screen.scale = depth / Math.max(1, cz);
    p.screen.x = Math.round(width / 2 + (p.screen.scale * p.camera.x * width) / 2);
    p.screen.y = Math.round(height / 2 - (p.screen.scale * p.camera.y * height) / 2);
    p.screen.w = Math.round((p.screen.scale * 2100 * width) / 2);
  }
  segment.clip = 0;
}

export function renderOrder(segments, baseSegment, drawDistance) {
  const list = [];
  for (let n = 0; n < drawDistance; n++) {
    list.push(segments[(baseSegment.index + n) % segments.length]);
  }
  return list;
}

export function accelerate(v, accel, dt) {
  return v + accel * dt;
}

export function limit(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

export function increase(start, inc, max) {
  let result = start + inc;
  while (result >= max) result -= max;
  while (result < 0) result += max;
  return result;
}

export function percentRemaining(n, total) {
  return (n % total) / total;
}

export function overlap(x1, w1, x2, w2, percent = 1) {
  const half1 = (w1 * percent) / 2;
  const half2 = (w2 * percent) / 2;
  return !(x1 + half1 < x2 - half2 || x1 - half1 > x2 + half2);
}
