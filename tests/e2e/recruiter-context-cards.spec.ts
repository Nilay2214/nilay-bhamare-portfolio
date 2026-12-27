import { test, expect } from '@playwright/test';

const RECRUITER_SECTIONS: { navName: RegExp; cardTitle: string }[] = [
  { navName: /^Skills$/i, cardTitle: 'TECHNICAL TOOLKIT' },
  { navName: /^Projects$/i, cardTitle: 'PROJECT CASE STUDIES' },
  { navName: /^Resume$/i, cardTitle: "VIEW NILAY'S RESUME" },
  { navName: /^Contact$/i, cardTitle: 'LET’S CONNECT' },
];

test.describe('Recruiter Contextual Cards Independent of WebGL', () => {
  test('navigates to each section, shows matching card, and hides on Overview', async ({ page }) => {
    await page.goto('/recruiter', { waitUntil: 'load' });

    for (const sec of RECRUITER_SECTIONS) {
      await page.locator('header nav a').filter({ hasText: sec.navName }).click();
      const card = page.locator(`aside[aria-label="${sec.cardTitle}"]`);
      await expect(card).toBeVisible();
      await expect(page.locator('aside[aria-label]')).toHaveCount(1);
    }

    // Returning to home/default Overview hides the contextual card
    await page.locator('header nav a').filter({ hasText: /^Overview$/i }).click();
    await expect(page.locator('aside[aria-label]')).toHaveCount(0);
  });

  test('shows contextual card immediately even when GLB request is delayed', async ({ page }) => {
    let releaseGlb: (() => void) | null = null;
    const glbGate = new Promise<void>((resolve) => {
      releaseGlb = resolve;
    });

    await page.route('**/*.glb', async (route) => {
      await glbGate;
      await route.continue();
    });

    await page.goto('/recruiter', { waitUntil: 'domcontentloaded' });
    await page.locator('header nav a').filter({ hasText: /^Skills$/i }).click();
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toBeVisible({ timeout: 2000 });

    await page.locator('header nav a').filter({ hasText: /^Contact$/i }).click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible({ timeout: 2000 });

    releaseGlb?.();
  });

  test('navigation and contextual cards work when WebGL is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
          return null;
        }
        return origGetContext.apply(this, [type, ...args] as Parameters<typeof origGetContext>);
      };
    });

    await page.goto('/recruiter', { waitUntil: 'load' });
    await page.locator('header nav a').filter({ hasText: /^Projects$/i }).click();
    await expect(page.locator('aside[aria-label="PROJECT CASE STUDIES"]')).toBeVisible({ timeout: 2000 });

    await page.locator('header nav a').filter({ hasText: /^Contact$/i }).click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('aside[aria-label]')).toHaveCount(1);
  });

  test('rapid section switching leaves no stale or duplicate card', async ({ page }) => {
    await page.goto('/recruiter', { waitUntil: 'load' });

    const nav = page.locator('header nav a');
    await nav.filter({ hasText: /^Skills$/i }).click();
    await nav.filter({ hasText: /^Projects$/i }).click();
    await nav.filter({ hasText: /^Resume$/i }).click();
    await nav.filter({ hasText: /^Contact$/i }).click();

    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible();
    await expect(page.locator('aside[aria-label]')).toHaveCount(1);
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toHaveCount(0);
    await expect(page.locator('aside[aria-label="PROJECT CASE STUDIES"]')).toHaveCount(0);
  });

  test('browser back and forward synchronize the contextual card', async ({ page }) => {
    await page.goto('/recruiter', { waitUntil: 'load' });

    await page.locator('header nav a').filter({ hasText: /^Skills$/i }).click();
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toBeVisible();

    await page.locator('header nav a').filter({ hasText: /^Contact$/i }).click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible();

    await page.goBack();
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toBeVisible();

    await page.goBack();
    await expect(page.locator('aside[aria-label]')).toHaveCount(0);

    await page.goForward();
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toBeVisible();
  });

  test('reduced-motion mode displays contextual cards immediately', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/recruiter', { waitUntil: 'load' });

    await page.locator('header nav a').filter({ hasText: /^Skills$/i }).click();
    await expect(page.locator('aside[aria-label="TECHNICAL TOOLKIT"]')).toBeVisible({ timeout: 2000 });

    await page.locator('header nav a').filter({ hasText: /^Contact$/i }).click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible({ timeout: 2000 });
  });

  test('mobile /recruiter contextual card and navigation work without overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/recruiter', { waitUntil: 'load' });

    const menuBtn = page.locator('header button[aria-label*="menu" i], header button:has(svg)').last();
    await menuBtn.click();
    await page.locator('header a, nav a').filter({ hasText: /^Contact$/i }).last().click();

    const card = page.locator('aside[aria-label="LET’S CONNECT"]');
    await expect(card).toBeVisible();
    await expect(page.locator('aside[aria-label]')).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });
});
