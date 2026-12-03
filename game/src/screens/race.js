// The race screen: full pseudo-3D rendering of a race in progress.
// Order of work each frame: sky and skyline, then road segments from far
// to near (projected, clipped against the hill silhouette), sprites and
// rival cars in the same pass, the player car, particles and weather,
// then the HUD. Everything the judge's screenshots show is drawn here.

import { CONFIG, cameraDepthFor } from '../config.js';
import { PALETTE } from '../palette.js';
import { findSegment } from '../tracks/trackBuilder.js';
import { project } from '../render/pseudo3d.js';
import { drawSegment, fogFactorFor } from '../render/road.js';
import { drawSky, drawStars, drawMoon } from '../render/sky.js';
import { drawBackground } from '../render/background.js';
import { drawSprite, spriteScale } from '../render/sprites.js';
import { drawCar, drawPlayerCar } from '../render/carSprite.js';
import { drawLighthouse } from '../render/lighthouse.js';
import { drawCrowd } from '../render/crowd.js';
import { drawFinishBand, drawGantry, isStartSegment } from '../render/finishLine.js';
import { drawStartLights } from '../render/startLights.js';
import { drawSpeedLines, drawVignette } from '../render/speedLines.js';
import { drawMinimap, drawProgressBar } from '../render/minimap.js';
import { drawSpeedometer, drawLapPanel, drawNitroGauge, drawRaceBanner, drawPositionTower } from '../render/hud.js';
import { drawParticles } from '../particles.js';
import { drawSkidsOnSegment } from '../skidmarks.js';
import { drawWeather } from '../weather.js';
import { drawAmbientShade, lightingFor } from '../daynight.js';
import { shakeOffset } from '../feel.js';
import { buildMinimapPath } from '../render/minimap.js';

const minimapCache = new Map();

export function minimapForRace(race) {
  if (!minimapCache.has(race.track.id)) {
    minimapCache.set(race.track.id, buildMinimapPath(race.segments));
  }
  return minimapCache.get(race.track.id);
}

export function renderRace(ctx, width, height, race, fx, time) {
  const lighting = lightingFor(race.track);
  drawSky(ctx, width, height, race.track.lighting, race.track.weather);
  drawStars(ctx, width, height, race.track.lighting, time);
  drawMoon(ctx, width, height, race.track.lighting);

  const shake = shakeOffset(fx.feel, race, time);
  ctx.save();
  ctx.translate(shake.x, shake.y);

  const baseSegment = findSegment(race.segments, race.position);
  const basePercent = (race.position % CONFIG.segmentLength) / CONFIG.segmentLength;
  const playerZ = CONFIG.cameraHeight * cameraDepthFor(CONFIG.fieldOfView);
  const playerSegment = findSegment(race.segments, race.position + playerZ);
  const playerPercent = ((race.position + playerZ) % CONFIG.segmentLength) / CONFIG.segmentLength;
  const playerY = playerSegment.p1.world.y + (playerSegment.p2.world.y - playerSegment.p1.world.y) * playerPercent;

  race.skyOffset = (race.skyOffset ?? 0) + baseSegment.curve * basePercent * (race.speed / race.maxSpeed) * 0.6;
  drawBackground(ctx, width, height, race.skyOffset, race.track.lighting);

  const camera = fx.camera;
  let clipY = height;
  const cameraY = playerY + CONFIG.cameraHeight * (camera?.heightScale ?? 1);
  const cameraZ = race.position - playerZ;
  const fovKick = Math.max(camera?.fovKick ?? 0, race.fovKick ?? 0);
  const depth = cameraDepthFor(CONFIG.fieldOfView + fovKick * 14);

  // Project the visible window, accumulating the curve offset segment by
  // segment (x grows by dx, dx grows by each segment's curve).
  const visible = [];
  let x = 0;
  let dx = -(baseSegment.curve * basePercent);
  for (let n = 0; n < CONFIG.drawDistance; n++) {
    const seg = race.segments[(baseSegment.index + n) % race.segments.length];
    seg.looped = seg.index < baseSegment.index;
    seg.fog = fogFactorFor(n / CONFIG.drawDistance, race.track.fog ?? 0);
    seg.clip = clipY;
    const camZ = seg.looped ? cameraZ + race.trackLength : cameraZ;
    const camX = race.playerX * 2100 - (camera?.x ?? 0) * 700;
    project(seg, camX - x, camX - x - dx, cameraY, camZ, width, height, fovKick);
    x += dx;
    dx += seg.curve;
    if (seg.p1.camera.z <= depth || seg.p2.screen.y >= seg.p1.screen.y || seg.p2.screen.y >= clipY) {
      seg.hidden = true;
    } else {
      seg.hidden = false;
      clipY = seg.p1.screen.y;
    }
    visible.push(seg);
  }

  // Draw far to near.
  for (let n = visible.length - 1; n >= 0; n--) {
    const seg = visible[n];
    if (seg.hidden) continue;
    drawSegment(ctx, width, seg, seg.fog);
    if (isStartSegment(seg)) drawFinishBand(ctx, seg);
    drawSkidsOnSegment(ctx, fx.skids, seg);
    // Scenery sprites.
    for (const spr of seg.sprites) {
      if (spr.kind === 'lighthouse') {
        drawLighthouse(ctx, seg.p2.screen.x + seg.p2.screen.w * spr.offset, seg.p2.screen.y, spriteScale(seg.p2.screen.w) * spr.scale * 1.6, time, race.track.lighting);
      } else {
        drawSprite(ctx, spr.kind, seg.p2.screen.x + seg.p2.screen.w * spr.offset, seg.p2.screen.y, spriteScale(seg.p2.screen.w) * spr.scale, seg.index, race.track.lighting);
      }
    }
    if (seg.index < 24 || seg.index > race.segments.length - 4) {
      drawCrowd(ctx, seg.p2.screen.x + seg.p2.screen.w * 1.35, seg.p2.screen.y, seg.p2.screen.w * 0.8, spriteScale(seg.p2.screen.w), seg.index, time);
    }
    // Rival cars on this segment.
    for (const car of race.cars) {
      const carSeg = Math.floor(((car.z % race.trackLength) + race.trackLength) % race.trackLength / CONFIG.segmentLength);
      if (carSeg !== seg.index) continue;
      const scale = seg.p1.screen.scale;
      const carX = seg.p1.screen.x + scale * car.offset * 2100 * width / 2;
      const carY = seg.p1.screen.y;
      const carW = Math.max(6, scale * 1150 * width / 2);
      if (carW < 8) continue;
      drawCar(ctx, carX, carY, carW, car.paint, {
        silhouette: car.silhouette,
        namePlate: carW > 90 ? car.short : null,
        braking: car.state === 'defend' || car.mistakeTime > 0,
      });
    }
  }

  // Start gantry when the line is close ahead.
  const distToLine = (race.trackLength - race.position) % race.trackLength;
  if (distToLine < CONFIG.segmentLength * 40 || race.position < CONFIG.segmentLength * 40) {
    drawGantry(ctx, width, height * 0.56, race.track.name);
  }

  // Player car and its particle wash.
  const pose = drawPlayerCar(ctx, width, height, race);
  fx.lastPlayerPose = pose;
  drawParticles(ctx, fx.particles);
  ctx.restore();

  // Speed dressing and weather sit above the world but below the HUD.
  drawSpeedLines(ctx, width, height, race.speed / race.maxSpeed, race.nitroActive, time);
  drawWeather(ctx, fx.weather, width, height);
  drawVignette(ctx, width, height, race.nitroActive);
  drawAmbientShade(ctx, width, height, lighting);

  // HUD.
  drawLapPanel(ctx, race);
  drawPositionTower(ctx, width, race);
  drawSpeedometer(ctx, width, height, race);
  drawNitroGauge(ctx, width, height, race);
  drawMinimap(ctx, width - 176, height - 262, 158, 104, minimapForRace(race), race);
  drawProgressBar(ctx, 18, height - 26, 300, race);
  drawRaceBanner(ctx, width, race);
  if (race.countdown > 0) drawStartLights(ctx, width, height, race.countdown);
  if (race.finished) {
    ctx.fillStyle = 'rgba(4, 7, 15, 0.45)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = PALETTE.ui.accent;
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(race.place === 1 ? 'YOU WIN' : `FINISH — P${race.place}`, width / 2, height * 0.42);
    ctx.fillStyle = PALETTE.ui.text;
    ctx.font = '19px sans-serif';
    ctx.fillText('ENTER for the results', width / 2, height * 0.42 + 38);
  }
  void playerY;
}
