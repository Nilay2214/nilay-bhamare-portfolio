import { spawnSync } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const baseUrl = process.env.LH_BASE_URL?.replace(/\/+$/, '');
const chromePath = process.env.CHROME_PATH;
const lighthouseBin = resolve('node_modules/.bin/lighthouse');
const outputDir = resolve('artifacts/lighthouse');

if (!baseUrl || !/^https:\/\//i.test(baseUrl)) {
  throw new Error('LH_BASE_URL must be a deployed HTTPS URL.');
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

    // Lighthouse defaults to mobile emulation. Use the desktop preset for desktop runs.
    if (device === 'desktop') args.push('--preset=desktop');

    process.stdout.write(`\\n[ L H ] ${device.toUpperCase()} ${url}\\n`);
    const result = spawnSync(lighthouseBin, args, {
      stdio: 'inherit',
      env: process.env,
      timeout: 180_000,
    });

    if (result.error || result.status !== 0) {
      failures += 1;
      process.stderr.write(`Lighthouse failed for ${device} ${url}: ${result.error?.message ?? `exit ${result.status}`}\\n`);
    }
  }
}

if (failures > 0) {
  throw new Error(`${failures} Lighthouse audit(s) failed to execute. Successful reports remain in artifacts/lighthouse/.`);
}

process.stdout.write('\\nAll 10 Lighthouse audits completed.\\n');
