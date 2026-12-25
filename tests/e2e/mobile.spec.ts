import { test, expect } from '@playwright/test';

const MOBILE_VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
];

const ROUTES = ['/profiles', '/recruiter', '/developer', '/explore', '/spider-test'];

test.describe('Mobile Responsive & Workflow Checks', () => {
  for (const vp of MOBILE_VIEWPORTS) {
    test(`no horizontal overflow across all routes at ${vp.width}x${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp);
      for (const r of ROUTES) {
        await page.goto(r, { waitUntil: 'load' });
        await page.waitForTimeout(300);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow, `Overflow detected on ${r} at ${vp.width}x${vp.height}`).toBe(false);
      }
    });
  }

  test('mobile navigation, resume viewer, project dialog, and contextual card at 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/recruiter', { waitUntil: 'load' });

    // Resume modal usable on mobile
    await page.getByRole('button', { name: /View Resume/i }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Project dialog usable on mobile
    const cjBtn = page.locator('#spider-campusjobs').getByRole('button', { name: /Project Details/i });
    await cjBtn.scrollIntoViewIfNeeded();
    await cjBtn.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');

    // Mobile menu opens & navigates to Contact -> contextual card renders
    const menuBtn = page.locator('header button[aria-label*="menu" i], header button:has(svg)').last();
    await menuBtn.click();
    await page.locator('header a, nav a').filter({ hasText: /^Contact$/i }).last().click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible({ timeout: 8000 });
  });
});
