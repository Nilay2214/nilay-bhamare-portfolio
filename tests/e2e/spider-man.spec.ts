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

    // Verify Swing Anchors A, B, and C
    for (const anchorId of ['A', 'B', 'C']) {
      await page.getByRole('button', { name: new RegExp(`^Anchor ${anchorId}`, 'i') }).click();
      await page.getByRole('button', { name: /Test Full Swing/i }).click();

      let sawWebVisible = false;
      let sawSwing = false;
      for (let i = 0; i < 10; i++) {
        await page.waitForTimeout(300);
        const txt = await page.locator('body').innerText();
        if (/Web\s+Visible/i.test(txt)) sawWebVisible = true;
        if (/Physics\s+(swing|release|landing)/i.test(txt)) sawSwing = true;
        if (sawWebVisible && sawSwing) break;
      }
      expect(sawWebVisible, `Anchor ${anchorId} web should become visible`).toBe(true);
      expect(sawSwing, `Anchor ${anchorId} should enter swing/release/landing`).toBe(true);
      await page.waitForTimeout(1200);
    }

    expect(cspErrors).toEqual([]);
  });
});
