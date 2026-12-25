import { test, expect } from '@playwright/test';

test.describe('Cross-Browser Compatibility, Reduced Motion, Zoom & WebGL', () => {
  test('prefers-reduced-motion: reduce renders cleanly without breaking layout or dialogs', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/recruiter', { waitUntil: 'load' });
    await expect(page.locator('h1')).toContainText('NILAY BHAMARE', { ignoreCase: true });

    await page.getByRole('button', { name: /View Resume/i }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('200% zoom equivalent viewport (640x450) preserves readability without overflow', async ({ page }) => {
    await page.setViewportSize({ width: 640, height: 450 });
    await page.goto('/recruiter', { waitUntil: 'load' });
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Spider-Man /spider-test WebGL, GLB, and tab visibility transition', async ({ page, browserName }) => {
    let glbStatus = 0;
    page.on('response', (r) => {
      if (r.url().includes('spider-man.glb')) glbStatus = r.status();
    });

    await page.goto('/spider-test', { waitUntil: 'load' });
    const webglSupported = await page.evaluate(() => {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    });

    if (!webglSupported) {
      // Headless WebKit/Firefox without GPU may report no WebGL; verify graceful fallback UI
      await expect(page.locator('body')).toContainText('Spider-Man 3D Inspection Studio');
      return;
    }

    await expect(page.locator('body')).toContainText('65', { timeout: 20_000 });
    await expect(page.locator('body')).toContainText('14', { timeout: 20_000 });
    expect([200, 304]).toContain(glbStatus);

    // Simulate tab visibility change
    await page.evaluate(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect(page.locator('body')).toContainText('Idle', { timeout: 5000 });
    test.info().annotations.push({ type: 'browser', description: `${browserName} WebGL=true` });
  });
});
