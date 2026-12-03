// HARBORLIGHT GRAND PRIX — hand-in program (Node 22, standard library only).
// The game itself is the static site under game/ (game/index.html plus its ES
// modules, no library, no network). This program copies game/ and screenshots/
// into the output directory and writes dossier.json with the vendored make.fun
// library, byte for byte the way the grader rebuilds it.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game with any static server rooted at game/.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's caps, mirrored so a local run refuses anything the scorer would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function readHead(path: string, bytes: number): Buffer {
  const fd = openSync(path, 'r');
  try {
    const buf = Buffer.alloc(bytes);
    const n = readSync(fd, buf, 0, bytes, 0);
    return buf.subarray(0, n);
  } finally {
    closeSync(fd);
  }
}

function walk(dir: string, base: string, acc: string[]): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    if (lstatSync(p).isDirectory()) walk(p, rel, acc);
    else acc.push(rel);
  }
}

function refusalReport(root: string, capsIn: DossierCaps, err: DossierError): string {
  const lines = [`dossier refused: ${err.message}`];
  const files: string[] = [];
  walk(join(root, 'game'), '', files);
  if (files.length > capsIn.game_max_files) lines.push(`game/ holds ${files.length} files, over ${capsIn.game_max_files}`);
  let total = 0;
  for (const rel of files) {
    total += lstatSync(join(root, 'game', rel)).size;
    if (Buffer.byteLength(rel) > GAME_PATH_MAX_BYTES) lines.push(`path too long: ${rel}`);
  }
  if (total > capsIn.game_max_bytes) lines.push(`game/ totals ${total} bytes, over ${capsIn.game_max_bytes}`);
  const idx = join(root, 'game', 'index.html');
  if (existsSync(idx) && lstatSync(idx).size > INDEX_HTML_MAX_BYTES) lines.push('game/index.html is over its cap');
  const shots: string[] = [];
  if (existsSync(join(root, 'screenshots'))) walk(join(root, 'screenshots'), '', shots);
  if (shots.length > DOSSIER_MAX_IMAGES) lines.push(`screenshots/ holds ${shots.length} images, over ${DOSSIER_MAX_IMAGES}`);
  for (const rel of shots) {
    if (lstatSync(join(root, 'screenshots', rel)).size > 262144) lines.push(`screenshot too large: ${rel}`);
  }
  void readHead;
  void DOSSIER_MAX_BYTES;
  return lines.join('\n');
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, caps, err));
  process.exit(1);
}
