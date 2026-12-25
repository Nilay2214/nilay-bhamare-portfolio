import { test, expect } from '@playwright/test';

const ROUTES = [
  { path: '/', marker: 'NILAY BHAMARE' },
  { path: '/profiles', marker: "WHO'S EXPLORING?" },
  { path: '/recruiter', marker: 'JAVA BACKEND & FULL STACK DEVELOPER' },
  { path: '/developer', marker: 'BUILDING SYSTEMS.' },
  { path: '/explore', marker: 'Java Backend Developer & Full-Stack Engineer' },
  { path: '/spider-test', marker: 'Spider-Man 3D Inspection Studio' },
];

test.describe('Critical Routes & Navigation', () => {
  for (const route of ROUTES) {
    test(`direct load, hydration, and reload: ${route.path}`, async ({ page }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      const httpErrors: string[] = [];

      page.on('pageerror', (e) => pageErrors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') consoleErrors.push(m.text());
      });
      page.on('response', (r) => {
        if (r.status() >= 400) httpErrors.push(`${r.status()} ${r.url()}`);
      });

      const res = await page.goto(route.path, { waitUntil: 'load' });
      expect(res?.status()).toBe(200);
      await expect(page.locator('#root')).not.toBeEmpty();
      await expect(page.locator('body')).toContainText(route.marker, { ignoreCase: true });

      const reloadRes = await page.reload({ waitUntil: 'load' });
      expect(reloadRes?.status()).toBe(200);
      await expect(page.locator('body')).toContainText(route.marker, { ignoreCase: true });

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
      expect(httpErrors).toEqual([]);
    });
  }

  test('profile selector navigation and browser back/forward', async ({ page }) => {
    await page.goto('/profiles', { waitUntil: 'load' });

    await page.getByRole('button', { name: /Recruiter/i }).click();
    await expect(page).toHaveURL(/\/recruiter$/);

    await page.goBack({ waitUntil: 'load' });
    await expect(page).toHaveURL(/\/profiles$/);

    await page.goForward({ waitUntil: 'load' });
    await expect(page).toHaveURL(/\/recruiter$/);

    await page.goto('/profiles', { waitUntil: 'load' });
    await page.getByRole('button', { name: /Developer/i }).click();
    await expect(page).toHaveURL(/\/developer$/);

    await page.goto('/profiles', { waitUntil: 'load' });
    await page.getByRole('button', { name: /Explore Everything/i }).click();
    await expect(page).toHaveURL(/\/explore$/);
  });
});
