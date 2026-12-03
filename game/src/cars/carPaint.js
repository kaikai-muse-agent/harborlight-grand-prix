// Procedural car liveries. Every car is drawn from the same silhouette
// family with its own paint scheme: body colour, stripe layout, lamp colour
// and a short decklid name, so the field reads apart at a glance.

export const STRIPE = { NONE: 'none', CENTRE: 'centre', SIDE: 'side', ROOF: 'roof', CHEVRON: 'chevron' };

export function livery(body, accent, stripe, lamp = '#ffe9a8') {
  return { body, accent, stripe, lamp };
}

export const PLAYER_PAINTS = [
  { name: 'Comet Red', paint: livery('#e2483d', '#f2ead8', STRIPE.CENTRE) },
  { name: 'Harbour Teal', paint: livery('#1f8a8c', '#f5a524', STRIPE.SIDE) },
  { name: 'Lamp Amber', paint: livery('#e8930c', '#0a0f1e', STRIPE.CHEVRON) },
  { name: 'Night Indigo', paint: livery('#3a4a9e', '#9db2cc', STRIPE.ROOF) },
];

export function paintForDriver(driver) {
  return driver.paint;
}

export function contrastText(hex) {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 150 ? '#0a0f1e' : '#f2ead8';
}
