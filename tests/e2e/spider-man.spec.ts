import { test, expect } from '@playwright/test';

const ALL_CLIPS = [
  'Idle', 'Greeting', 'Thinking', 'Pointing', 'Walking', 'Running',
  'JumpStart', 'Jump', 'WebShoot', 'WebSwing', 'SwingRelease', 'Landing',
  'Sitting', 'Celebrating',
];

test.describe('Spider-Man 3D Model, 14 Clips & Swing Anchors', () => {
  test('loads FFH GLB (65 bones, 14 clips), all 14 animations advance, and Anchors A/B/C swing cleanly', async ({ page }) => {
    test.setTimeout(90_000);
    const cspErrors: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error' && /content security policy|csp/i.test(m.text())) {
        cspErrors.push(m.text());
      }
    });

    await page.goto('/spider-test', { waitUntil: 'load' });
    await expect(page.locator('body')).toContainText('Bones', { timeout: 20_000 });
    await expect(page.locator('body')).toContainText('65', { timeout: 20_000 });
    await expect(page.locator('body')).toContainText('14', { timeout: 20_000 });

    // Verify all 14 clips trigger & advance playback
    for (const clip of ALL_CLIPS) {
      const lbl = page.locator('button p').filter({ hasText: new RegExp(`^${clip}$`) }).first();
      await lbl.locator('..').click();
      await expect(page.locator('body')).toContainText(`Playing: ${clip}`);
      await page.waitForTimeout(220);
    }

    // Verify Swing Anchors A, B, and C (UI + Three.js scene-level state)
    for (const anchorId of ['A', 'B', 'C'] as const) {
      await page.getByRole('button', { name: new RegExp(`^Anchor ${anchorId}`, 'i') }).click();
      await page.getByRole('button', { name: /Test Full Swing/i }).click();

      let sawWebVisible = false;
      let sawSwing = false;
      let sawSceneWeb = false;
      for (let i = 0; i < 20; i++) {
        await page.waitForTimeout(200);
        const txt = await page.locator('body').innerText();
        const dbg = await page.evaluate(() => (window as unknown as { __spiderStudioDebug?: { webVisible: boolean; webLength: number; activeAnchor: string } }).__spiderStudioDebug);
        if (/Web\s+Visible/i.test(txt)) sawWebVisible = true;
        if (/Physics\s+(swing|release|landing)/i.test(txt)) sawSwing = true;
        if (dbg?.webVisible && dbg.webLength > 0 && dbg.activeAnchor === anchorId) sawSceneWeb = true;
        if (sawWebVisible && sawSwing && sawSceneWeb) break;
      }
      expect(sawWebVisible, `Anchor ${anchorId} web should become visible`).toBe(true);
      expect(sawSceneWeb, `Anchor ${anchorId} Three.js WebShooter should be visible with length > 0`).toBe(true);
      expect(sawSwing, `Anchor ${anchorId} should enter swing/release/landing`).toBe(true);
      await page.waitForTimeout(1200);
    }

    expect(cspErrors).toEqual([]);
  });

  test('Anchor A/B/C switching, repeated shooting, release/reset cleanup, and pause/resume', async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto('/spider-test', { waitUntil: 'load' });
    await expect(page.locator('body')).toContainText('Bones', { timeout: 20_000 });
    await expect(page.locator('body')).toContainText('65', { timeout: 20_000 });

    // Rapidly switch anchors and trigger Shoot Web repeatedly
    for (const anchorId of ['C', 'A', 'B'] as const) {
      await page.getByRole('button', { name: new RegExp(`^Anchor ${anchorId}`, 'i') }).click();
      await page.getByRole('button', { name: /^Shoot Web$/i }).click();
      await expect
        .poll(
          async () =>
            page.evaluate((aid) => {
              const d = (window as unknown as { __spiderStudioDebug?: { webVisible: boolean; webLength: number; activeAnchor: string } }).__spiderStudioDebug;
              return Boolean(d?.webVisible && d.webLength > 0 && d.activeAnchor === aid);
            }, anchorId),
          { timeout: 5000 }
        )
        .toBe(true);

      // Reset cleans up web visibility and length
      await page.getByRole('button', { name: /Reset model and camera/i }).click();
      await expect
        .poll(
          async () =>
            page.evaluate(() => {
              const d = (window as unknown as { __spiderStudioDebug?: { webVisible: boolean; webLength: number } }).__spiderStudioDebug;
              return d ? !d.webVisible && d.webLength === 0 : false;
            }),
          { timeout: 3000 }
        )
        .toBe(true);
    }

    // Pause / Resume mid-swing
    await page.getByRole('button', { name: /^Anchor A/i }).click();
    await page.getByRole('button', { name: /Start Swing/i }).click();
    await expect
      .poll(
        async () =>
          page.evaluate(() => (window as unknown as { __spiderStudioDebug?: { webVisible: boolean } }).__spiderStudioDebug?.webVisible ?? false),
        { timeout: 5000 }
      )
      .toBe(true);

    await page.getByRole('button', { name: /Pause animation/i }).click();
    const pausedStage = await page.evaluate(() => (window as unknown as { __spiderStudioDebug?: { stage: string } }).__spiderStudioDebug?.stage);
    await page.waitForTimeout(400);
    const stillPausedStage = await page.evaluate(() => (window as unknown as { __spiderStudioDebug?: { stage: string } }).__spiderStudioDebug?.stage);
    expect(stillPausedStage).toBe(pausedStage);

    await page.getByRole('button', { name: /Play animation/i }).click();
    await expect
      .poll(
        async () =>
          page.evaluate(() => (window as unknown as { __spiderStudioDebug?: { stage: string; webVisible: boolean } }).__spiderStudioDebug?.stage === 'done'),
        { timeout: 8000 }
      )
      .toBe(true);
  });

  test('queues Anchor A swing triggered before GLB finishes loading', async ({ page }) => {
    test.setTimeout(60_000);
    let releaseGlb: (() => void) | null = null;
    const glbGate = new Promise<void>((resolve) => {
      releaseGlb = resolve;
    });

    await page.route('**/*.glb', async (route) => {
      await glbGate;
      await route.continue();
    });

    await page.goto('/spider-test', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /^Anchor A/i }).click();
    await page.getByRole('button', { name: /Test Full Swing/i }).click();

    releaseGlb?.();

    await expect(page.locator('body')).toContainText('65', { timeout: 20_000 });
    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const d = (window as unknown as { __spiderStudioDebug?: { webVisible: boolean; webLength: number; activeAnchor: string } }).__spiderStudioDebug;
            return Boolean(d?.webVisible && d.webLength > 0 && d.activeAnchor === 'A');
          }),
        { timeout: 10_000 }
      )
      .toBe(true);
  });
});
