// Parse and import-graph check: imports every game module except the
// browser entry (src/main.js touches the DOM at top level) in Node, which
// validates ESM syntax and that every relative import resolves.

import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('./game/', import.meta.url).pathname;

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (name.endsWith('.js')) acc.push(p);
  }
  return acc;
}

const files = walk(root).filter((f) => !f.endsWith('src/main.js'));
let failed = 0;
for (const f of files) {
  try {
    await import(pathToFileURL(f).href);
  } catch (err) {
    failed += 1;
    console.log('FAIL', f.replace(root, ''), '-', err.message.split('\n')[0]);
  }
}
console.log(`checked ${files.length} modules, ${failed} failed`);
process.exit(failed ? 1 : 0);
