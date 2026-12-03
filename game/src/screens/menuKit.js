// Shared menu drawing: dark harbour panels, a title block, selectable
// rows and a footer hint. Every menu screen composes from these so the
// game's interface reads as one system.

import { PALETTE } from '../palette.js';
import { state } from '../state.js';

export function drawMenuBackground(ctx, width, height, time) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  g.addColorStop(0, '#0a1226');
  g.addColorStop(0.7, '#0d1834');
  g.addColorStop(1, '#081020');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  // Water shimmer at the bottom.
  ctx.fillStyle = 'rgba(39, 64, 105, 0.5)';
  for (let i = 0; i < 46; i++) {
    const y = height - 60 + (i % 5) * 11;
    const x = ((i * 173 + Math.sin(time * 0.8 + i) * 22) % width + width) % width;
    ctx.fillRect(x, y, 34 + (i % 4) * 12, 2);
  }
}

export function drawTitleBlock(ctx, width, title, subtitle) {
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(title, width / 2, 96);
  if (subtitle) {
    ctx.fillStyle = PALETTE.ui.dim;
    ctx.font = '17px sans-serif';
    ctx.fillText(subtitle, width / 2, 126);
  }
}

export function drawMenuList(ctx, x, y, items, selected, opts = {}) {
  const rowH = opts.rowH ?? 44;
  const w = opts.width ?? 520;
  ctx.textAlign = 'left';
  items.forEach((item, i) => {
    const ry = y + i * rowH;
    const active = i === selected;
    ctx.fillStyle = active ? 'rgba(245, 165, 36, 0.16)' : 'rgba(8, 13, 28, 0.55)';
    ctx.fillRect(x, ry - 28, w, 38);
    if (active) {
      ctx.fillStyle = PALETTE.ui.accent;
      ctx.fillRect(x, ry - 28, 5, 38);
    }
    ctx.fillStyle = item.disabled ? '#5a6c88' : active ? PALETTE.ui.text : PALETTE.ui.dim;
    ctx.font = `${active ? 'bold ' : ''}20px sans-serif`;
    ctx.fillText(item.label, x + 20, ry);
    if (item.note) {
      ctx.font = '15px sans-serif';
      ctx.fillStyle = PALETTE.ui.dim;
      ctx.textAlign = 'right';
      ctx.fillText(item.note, x + w - 16, ry);
      ctx.textAlign = 'left';
    }
  });
  return y + items.length * rowH;
}

export function menuNavigate(items, input) {
  let idx = state.menuIndex;
  if (input.upPressed) idx = (idx - 1 + items.length) % items.length;
  if (input.downPressed) idx = (idx + 1) % items.length;
  state.menuIndex = idx;
  if (input.confirmPressed) {
    const item = items[idx];
    if (item && !item.disabled) return item;
  }
  const click = input.click;
  if (click) {
    const rowH = 44;
    const rel = Math.floor((click.y - input.listY) / rowH);
    if (rel >= 0 && rel < items.length && click.x >= input.listX && click.x <= input.listX + 520) {
      state.menuIndex = rel;
      const item = items[rel];
      if (item && !item.disabled) return item;
    }
  }
  return null;
}

export function drawFooter(ctx, width, height, text) {
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ui.dim;
  ctx.font = '14px sans-serif';
  ctx.fillText(text, width / 2, height - 18);
}

export function drawCredits(ctx, width) {
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.ui.accent;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`${state.credits} CR`, width - 24, 40);
}
