import { test, expect } from '@playwright/test';

test.describe('Spider-Man GLTF Loading, Immediate Reload & Unmount Lifecycle', () => {
  test('/developer first load and immediate reload produce zero GLTF or console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const txt = m.text();
        if (txt.includes('NS_BINDING_ABORTED') || txt.includes('status=2152398850')) return;
        errors.push(txt);
      }
    });

    await page.goto('/developer', { waitUntil: 'load' });
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });

    await page.reload({ waitUntil: 'load' });
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });
    await expect(page.locator('body')).toContainText('BUILDING SYSTEMS.');
    expect(errors).toEqual([]);
  });

  test('/recruiter first load and immediate reload produce zero GLTF or console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const txt = m.text();
        if (txt.includes('NS_BINDING_ABORTED') || txt.includes('status=2152398850')) return;
        errors.push(txt);
      }
    });

    await page.goto('/recruiter', { waitUntil: 'load' });
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });

    await page.reload({ waitUntil: 'load' });
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });
    await expect(page.locator('h1')).toContainText('NILAY BHAMARE', { ignoreCase: true });
    expect(errors).toEqual([]);
  });

  test('repeated route navigation while GLB loading is in progress does not create duplicate or broken loaders', async ({ page }) => {
    let releaseGlb: (() => void) | null = null;
    const glbGate = new Promise<void>((resolve) => {
      releaseGlb = resolve;
    });

    await page.route('**/*.glb', async (route) => {
      await glbGate;
      await route.continue();
    });

    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const txt = m.text();
        if (txt.includes('NS_BINDING_ABORTED') || txt.includes('status=2152398850')) return;
        errors.push(txt);
      }
    });

    await page.goto('/recruiter', { waitUntil: 'domcontentloaded' });
    await page.goto('/developer', { waitUntil: 'domcontentloaded' });
    await page.goto('/explore', { waitUntil: 'domcontentloaded' });
    await page.goto('/developer', { waitUntil: 'domcontentloaded' });

    releaseGlb?.();

    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });
    await expect(page.locator('body')).toContainText('BUILDING SYSTEMS.');
    expect(errors).toEqual([]);
  });

  test('model loads cleanly after unmount and remount via /profiles', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') {
        const txt = m.text();
        if (txt.includes('NS_BINDING_ABORTED') || txt.includes('status=2152398850')) return;
        errors.push(txt);
      }
    });

    await page.goto('/developer', { waitUntil: 'load' });
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });

    await page.goto('/profiles', { waitUntil: 'load' });
    await page.getByRole('button', { name: /Developer/i }).click();
    await expect(page).toHaveURL(/\/developer$/);
    await expect(page.getByRole('status')).toBeHidden({ timeout: 20_000 });
    expect(errors).toEqual([]);
  });

  test('GLB request failure surfaces handled error alert instead of false success', async ({ page }) => {
    await page.route('**/*.glb', (route) => route.abort('failed'));

    await page.goto('/developer', { waitUntil: 'load' });
    await expect(page.getByRole('alert')).toContainText('Spider-Man could not load', { timeout: 10_000 });
  });
});
