/**
 * Reusable production route, asset, and React render verification script.
 * Usage:
 *   node scripts/verify-production.mjs [baseUrl]
 * Default baseUrl: https://nilay-bhamare-portfolio.vercel.app
 */
const BASE_URL = (process.argv[2] || 'https://nilay-bhamare-portfolio.vercel.app').replace(/\/$/, '');

const ROUTES = ['/', '/profiles', '/recruiter', '/developer', '/explore', '/spider-test'];
const CRITICAL_ASSETS = [
  { path: '/models/spider-man/spider-man.glb', expectedType: 'model/gltf-binary', minBytes: 4000000 },
  { path: '/draco/draco_decoder.wasm', expectedType: 'wasm', minBytes: 100000 },
  { path: '/draco/draco_wasm_wrapper.js', expectedType: 'javascript', minBytes: 10000 },
  { path: '/resume.pdf', expectedType: 'application/pdf', minBytes: 10000 },
  { path: '/sitemap.xml', expectedType: 'xml', minBytes: 100 },
  { path: '/robots.txt', expectedType: 'text/plain', minBytes: 50 },
  { path: '/og-image.png', expectedType: 'image/png', minBytes: 5000 },
  { path: '/images/nilay_hero_cutout.webp', expectedType: 'image/webp', minBytes: 50000 },
  { path: '/images/campusjobs-home.png', expectedType: 'image/png', minBytes: 20000 },
];

async function run() {
  const results = [];
  let hasFailure = false;

  // 1. Route HTML & SPA bundle reference checks
  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    try {
      const res = await fetch(url);
      const html = await res.text();
      const hasRoot = html.includes('<div id="root"></div>') || html.includes('id="root"');
      const hasJs = /<script[^>]+src="\/assets\/[^"]+\.js"/i.test(html);
      const hasCss = /<link[^>]+href="\/assets\/[^"]+\.css"/i.test(html);
      const pass = res.status === 200 && hasRoot && hasJs && hasCss;
      if (!pass) hasFailure = true;
      results.push({ check: `ROUTE ${route}`, status: pass ? 'PASS' : 'FAIL', http: res.status, hasRoot, hasJs, hasCss });
    } catch (err) {
      hasFailure = true;
      results.push({ check: `ROUTE ${route}`, status: 'FAIL', error: err.message });
    }
  }

  // 2. Critical static & 3D asset checks
  for (const asset of CRITICAL_ASSETS) {
    const url = `${BASE_URL}${asset.path}`;
    try {
      const res = await fetch(url);
      const buf = await res.arrayBuffer();
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      const pass = res.status === 200 && buf.byteLength >= asset.minBytes && ct.includes(asset.expectedType);
      if (!pass) hasFailure = true;
      results.push({
        check: `ASSET ${asset.path}`,
        status: pass ? 'PASS' : 'FAIL',
        http: res.status,
        bytes: buf.byteLength,
        contentType: ct,
      });
    } catch (err) {
      hasFailure = true;
      results.push({ check: `ASSET ${asset.path}`, status: 'FAIL', error: err.message });
    }
  }

  // 3. Optional Playwright live React hydration + console/link check if playwright is available
  try {
    const { chromium } = await import('playwright');
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(`${BASE_URL}/recruiter`, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(1200);
    const domCheck = await page.evaluate(() => ({
      rendered: document.body.innerText.includes('Nilay Bhamare'),
      hasResume: !!document.querySelector('a[href="/resume.pdf"]'),
      hasGithub: !!document.querySelector('a[href*="github.com/Nilay2214"]'),
      hasLinkedin: !!document.querySelector('a[href*="linkedin.com"]'),
    }));
    await browser.close();

    const pass = domCheck.rendered && domCheck.hasResume && domCheck.hasGithub && domCheck.hasLinkedin && errors.length === 0;
    if (!pass) hasFailure = true;
    results.push({ check: 'HYDRATION & LINKS /recruiter', status: pass ? 'PASS' : 'FAIL', ...domCheck, errors });
  } catch {
    results.push({ check: 'HYDRATION & LINKS /recruiter', status: 'BLOCKED', note: 'playwright not installed in current NODE_PATH' });
  }

  console.log(JSON.stringify({ baseUrl: BASE_URL, overall: hasFailure ? 'FAIL' : 'PASS', results }, null, 2));
  if (hasFailure) process.exit(1);
}

run();
