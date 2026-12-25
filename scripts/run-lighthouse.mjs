import { spawnSync } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const baseUrl = process.env.LH_BASE_URL?.replace(/\/+$/, '');
const chromePath = process.env.CHROME_PATH;
const lighthouseBin = resolve('node_modules/.bin/lighthouse');
const outputDir = resolve('artifacts/lighthouse');

const isHttpsUrl = /^https:\/\//i.test(baseUrl ?? '');
const isLocalPreview = /^http:\/\/(?:127\.0\.0\.1|localhost):\d+(?:\/|$)/i.test(baseUrl ?? '');

if (!baseUrl || (!isHttpsUrl && !isLocalPreview)) {
  throw new Error('LH_BASE_URL must be HTTPS or a localhost Vite production preview.');
}
if (!chromePath || !existsSync(chromePath)) {
  throw new Error('CHROME_PATH must point to the installed Playwright Chromium executable.');
}
if (!existsSync(lighthouseBin)) {
  throw new Error('Lighthouse CLI is missing. Install the pinned Lighthouse dependency first.');
}

mkdirSync(outputDir, { recursive: true });

const routes = [
  { slug: 'home', path: '/' },
  { slug: 'profiles', path: '/profiles' },
  { slug: 'recruiter', path: '/recruiter' },
  { slug: 'developer', path: '/developer' },
  { slug: 'explore', path: '/explore' },
];

let failures = 0;

for (const route of routes) {
  for (const device of ['mobile', 'desktop']) {
    const url = new URL(route.path, baseUrl).toString();
    const outputPath = resolve(outputDir, `${device}-${route.slug}.json`);
    const args = [
      url,
      `--chrome-path=${chromePath}`,
      '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
      '--output=json',
      `--output-path=${outputPath}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--quiet',
    ];

    if (device === 'desktop') args.push('--preset=desktop');

    let result;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      process.stdout.write(`\n[ LH ] ${device.toUpperCase()} ${url} (attempt ${attempt}/2)\n`);
      result = spawnSync(lighthouseBin, args, {
        stdio: 'inherit',
        env: process.env,
        timeout: 180_000,
      });

      if (!result.error && result.status === 0) break;
      const reason = result.error?.message ?? `exit ${result.status}`;
      if (attempt < 2) {
        process.stderr.write(`Lighthouse failed for ${device} ${url}: ${reason}. Retrying once.\n`);
      } else {
        failures += 1;
        process.stderr.write(`Lighthouse failed for ${device} ${url} after retry: ${reason}\n`);
      }
    }
  }
}

if (failures > 0) {
  throw new Error(`${failures} Lighthouse audit(s) failed after retry. Successful reports remain in artifacts/lighthouse/.`);
}

process.stdout.write('\nAll 10 production Lighthouse audits completed.\n');
