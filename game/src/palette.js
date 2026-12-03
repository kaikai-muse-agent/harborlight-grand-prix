// Harbour colour script. One dusk-to-night palette family runs the whole
// game: deep harbour blue, wet asphalt, sodium lamp amber and signal red.
// The only warm accent on track is a rival's brake light and the nitro flame.

export const PALETTE = {
  sky: {
    duskTop: '#1b2a52', duskHorizon: '#e8804f',
    nightTop: '#060a1c', nightHorizon: '#274069',
    dawnTop: '#274069', dawnHorizon: '#f2b879',
    rainTop: '#131c2e', rainHorizon: '#54677f',
    fogTop: '#2a3547', fogHorizon: '#8fa3b5',
  },
  road: {
    asphaltLight: '#4a4f5c', asphaltDark: '#414654',
    wetLight: '#3d4356', wetDark: '#363c4e',
    rumbleLight: '#c8433c', rumbleDark: '#e8e4da',
    laneLine: '#e8e4da',
    grassLight: '#2e4632', grassDark: '#29402d',
    apronLight: '#5c5648', apronDark: '#544e42',
    sandLight: '#8a7a52', sandDark: '#7d6f4b',
  },
  ui: {
    ink: '#0a0f1e',
    panel: 'rgba(8, 13, 28, 0.82)',
    panelEdge: '#3d5a80',
    text: '#f2ead8',
    dim: '#9db2cc',
    accent: '#f5a524',
    good: '#57d977',
    bad: '#ff5d5d',
    nitro: '#ffb03a',
    nitroHot: '#ff7847',
  },
  cars: {
    player: '#e2483d',
    shadow: 'rgba(0,0,0,0.35)',
  },
};

export function shade(hex, factor) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

export function roadColorsFor(surface, lightBand) {
  const r = PALETTE.road;
  if (surface === 'wet') return lightBand ? [r.wetLight, r.rumbleLight] : [r.wetDark, r.rumbleDark];
  if (surface === 'apron') return lightBand ? [r.apronLight, r.rumbleLight] : [r.apronDark, r.rumbleDark];
  return lightBand ? [r.asphaltLight, r.rumbleLight] : [r.asphaltDark, r.rumbleDark];
}

export function groundColorsFor(ground, lightBand) {
  const r = PALETTE.road;
  if (ground === 'sand') return lightBand ? r.sandLight : r.sandDark;
  if (ground === 'apron') return lightBand ? r.apronLight : r.apronDark;
  return lightBand ? r.grassLight : r.grassDark;
}
