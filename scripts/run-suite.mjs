import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createConnection } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';

const features = ['FR-01', 'FR-09', 'FR-15'];
const browsers = ['chromium', 'firefox', 'webkit'];
const selected = process.argv[2] ? [process.argv[2].toUpperCase()] : features;
if (selected.some(feature => !features.includes(feature)) || process.argv.length > 3) {
  throw new Error('Usage: npm test [-- FR-01|FR-09|FR-15]');
}

const sut = resolve('.sut/eshop-sut');
const apps = [
  { name: 'backend', port: 3000, args: ['server.js'], ready: '/api/products' },
  { name: 'frontend-web', port: 5173, args: ['node_modules/vite/bin/vite.js', '--port', '5173', '--strictPort'], ready: '/register' },
  { name: 'frontend-admin', port: 5174, args: ['node_modules/vite/bin/vite.js', '--port', '5174', '--strictPort'], ready: '/' },
];

for (const app of apps) {
  if (!existsSync(resolve(sut, app.name, 'node_modules'))) {
    throw new Error('Run npm run setup before starting the suite.');
  }
  const busy = await new Promise((resolvePort, rejectPort) => {
    const socket = createConnection({ port: app.port, host: 'localhost' });
    socket.once('connect', () => { socket.destroy(); resolvePort(true); });
    socket.once('error', error => {
      if (error.code === 'ECONNREFUSED') resolvePort(false);
      else rejectPort(error);
    });
  });
  if (busy) throw new Error(`Port ${app.port} is in use. Stop that server to run the isolated SUT.`);
}

const root = resolve(process.env.HW04_OUTPUT ?? 'evidence/runs');
const raw = resolve('test-results');
mkdirSync(root, { recursive: true });
mkdirSync(raw, { recursive: true });
const servers = [];
const runs = [];
let failure = false;

function stopServers() {
  for (const server of servers) server.kill();
}
process.once('SIGINT', () => { stopServers(); process.exit(130); });
process.once('SIGTERM', () => { stopServers(); process.exit(143); });

try {
  for (const app of apps) {
    const server = spawn(process.execPath, app.args, {
      cwd: resolve(sut, app.name),
      stdio: ['ignore', 'inherit', 'inherit'],
    });
    servers.push(server);
    const deadline = Date.now() + 25_000;
    let ready = false;
    while (Date.now() < deadline && server.exitCode === null) {
      try {
        const response = await fetch(`http://localhost:${app.port}${app.ready}`, { signal: AbortSignal.timeout(1500) });
        if (response.ok && (app.port !== 3000 || (await response.json()).length >= 5)) {
          ready = true;
          break;
        }
      } catch {
        // The server may still be starting.
      }
      await delay(200);
    }
    if (!ready) throw new Error(`${app.name} did not become ready on port ${app.port}`);
  }

  const seeded = spawnSync(process.execPath, ['scripts/seed-catalog.cjs', resolve(sut, 'backend')], { stdio: 'inherit' });
  if (seeded.status !== 0) throw new Error('Coupon fixtures could not be inserted.');

  for (const feature of selected) {
    for (const browser of browsers) {
      const directory = `${feature.toLowerCase()}-${browser}`;
      const report = resolve(root, directory);
      const result = resolve(raw, directory + '.json');
      const startedAt = new Date().toISOString();
      console.log(`\n${feature} · ${browser} · Run by: 23120202 · ${startedAt}`);
      const execution = spawnSync(process.execPath, [
        'node_modules/@playwright/test/cli.js', 'test', feature.toLowerCase() + '.spec.mjs',
        '--project', browser, '--output', resolve(raw, directory),
      ], {
        stdio: 'inherit',
        env: {
          ...process.env,
          HW04_REPORT: report,
          HW04_RESULT: result,
          HW04_STARTED_AT: startedAt,
          HW04_FEATURE: feature,
          HW04_BROWSER: browser,
        },
      });
      if (execution.status !== 0) failure = true;
      const results = JSON.parse(readFileSync(result, 'utf8'));
      if (!existsSync(resolve(report, 'index.html'))) throw new Error(`Missing HTML report for ${directory}`);
      runs.push({
        feature, browser, startedAt, directory, status: execution.status,
        passed: results.stats.expected,
        failed: results.stats.unexpected,
        skipped: results.stats.skipped,
      });
    }
  }
} finally {
  stopServers();
  writeFileSync(resolve(root, 'manifest.json'), JSON.stringify(runs, null, 2) + '\n');
}
process.exitCode = failure ? 1 : 0;
