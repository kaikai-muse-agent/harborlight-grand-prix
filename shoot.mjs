// Screenshot shooter: drives the real game in headless Chrome over CDP,
// loads each staged ?shot= scene, lets the autopilot run a few seconds of
// real frames, then captures the canvas exactly as rendered.
// Output: screenshots/1-cover.jpg, 2-garage.jpg, 3-drift-night.jpg,
// 4-standings.jpg at 1280x720 JPEG.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const CHROME = '/home/hatch/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell';
const PORT = 9223;
const ROOT = new URL('./game/', import.meta.url).pathname;
const OUT = new URL('./screenshots/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const path = join(ROOT, url.pathname === '/' ? 'index.html' : url.pathname);
  if (!existsSync(path) || !statSync(path).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  res.end(readFileSync(path));
});
await new Promise((r) => server.listen(8907, r));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitPort() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return;
    } catch { /* not up */ }
    await sleep(200);
  }
  throw new Error('chrome devtools port never came up');
}

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, '--window-size=1280,720', 'about:blank',
], { stdio: 'ignore' });

const SHOTS = [
  { name: '1-cover.jpg', url: 'http://127.0.0.1:8907/index.html?shot=cover&seed=20261203', wait: 2600 },
  { name: '2-garage.jpg', url: 'http://127.0.0.1:8907/index.html?shot=garage&seed=20261203', wait: 1200 },
  { name: '3-drift-night.jpg', url: 'http://127.0.0.1:8907/index.html?shot=drift&seed=20261203', wait: 2200 },
  { name: '4-standings.jpg', url: 'http://127.0.0.1:8907/index.html?shot=standings&seed=20261203', wait: 1200 },
];

try {
  await waitPort();
  const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails?.exception?.description ?? 'exception');
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      errors.push(msg.params.args?.map((a) => a.value ?? a.description ?? '').join(' '));
    }
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable');
  for (const shot of SHOTS) {
    await send('Page.navigate', { url: shot.url });
    await sleep(shot.wait);
    const stateRes = await send('Runtime.evaluate', {
      expression: `JSON.stringify({ screen: window.__hlgpScreen ?? null, hasRace: !!window.__hlgpRace })`,
      returnByValue: true,
    });
    void stateRes;
    const shotRes = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82, fromSurface: true });
    const data = shotRes.result?.data;
    if (!data) throw new Error(`no screenshot data for ${shot.name}`);
    writeFileSync(join(OUT, shot.name), Buffer.from(data, 'base64'));
    console.log('shot', shot.name);
  }
  console.log('JS errors:', errors.length ? errors.slice(0, 8) : 'none');
  ws.close();
} finally {
  chrome.kill();
  server.close();
}
