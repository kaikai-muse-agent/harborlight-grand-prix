// Keyboard and mouse input, polled once per frame by the game loop.
// Keys are tracked as held-state plus an edge-triggered "pressed" set so
// menus can react to a tap while driving reads the held state.

const held = new Set();
const pressed = new Set();
let mouseClicked = false;
let mouseX = 0;
let mouseY = 0;

const KEYMAP = {
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  Space: 'drift',
  ShiftLeft: 'nitro', ShiftRight: 'nitro', KeyN: 'nitro',
  Enter: 'confirm',
  Escape: 'pause', KeyP: 'pause',
  KeyM: 'mute',
  KeyR: 'restart',
  KeyC: 'car',
};

export function initInput(canvas) {
  window.addEventListener('keydown', (ev) => {
    const name = KEYMAP[ev.code];
    if (name) {
      if (!held.has(name)) pressed.add(name);
      held.add(name);
      if (name === 'up' || name === 'down' || name === 'left' || name === 'right' || name === 'drift') {
        ev.preventDefault();
      }
    }
  });
  window.addEventListener('keyup', (ev) => {
    const name = KEYMAP[ev.code];
    if (name) held.delete(name);
  });
  window.addEventListener('blur', () => held.clear());
  canvas.addEventListener('mousedown', (ev) => {
    mouseClicked = true;
    const rect = canvas.getBoundingClientRect();
    mouseX = ((ev.clientX - rect.left) / rect.width) * canvas.width;
    mouseY = ((ev.clientY - rect.top) / rect.height) * canvas.height;
  });
}

export function isDown(name) {
  return held.has(name);
}

export function wasPressed(name) {
  return pressed.has(name);
}

export function endFrameInput() {
  pressed.clear();
  mouseClicked = false;
}

export function consumeClick() {
  if (!mouseClicked) return null;
  mouseClicked = false;
  return { x: mouseX, y: mouseY };
}

export function steeringAxis() {
  let axis = 0;
  if (held.has('left')) axis -= 1;
  if (held.has('right')) axis += 1;
  return axis;
}
