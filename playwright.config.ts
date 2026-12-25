import { defineConfig } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'artifacts/portfolio-phase7/e2e-results.json' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        ...(isCI ? {} : { channel: 'chrome' }),
        launchOptions: {
          args: [
            '--enable-webgl',
            '--ignore-gpu-blocklist',
            '--use-gl=angle',
            isCI ? '--use-angle=swiftshader' : '--use-angle=d3d11',
          ],
        },
      },
    },
    {
      name: 'firefox',
      testIgnore: /spider-man\.spec\.ts|mobile\.spec\.ts/,
      use: {
        browserName: 'firefox',
      },
    },
    {
      name: 'webkit',
      testIgnore: /spider-man\.spec\.ts|recruiter-developer-explore\.spec\.ts/,
      use: {
        browserName: 'webkit',
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4173 --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !isCI,
    timeout: 30_000,
  },
});
