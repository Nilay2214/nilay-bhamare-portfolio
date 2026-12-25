import { test, expect } from '@playwright/test';

test.describe('Recruiter, Developer & Explore Interactions', () => {
  test('Recruiter: skills filter, resume viewer, contact form validation, and contextual card', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('/recruiter', { waitUntil: 'load' });

    // Skills filter
    const backendBtn = page.locator('#skills').getByRole('tab', { name: /^Backend$/i });
    await backendBtn.scrollIntoViewIfNeeded();
    await backendBtn.click();
    await expect(backendBtn).toHaveClass(/bg-stream-red/);

    // Resume viewer modal
    await page.getByRole('button', { name: /View Resume/i }).first().click();
    const resumeDialog = page.getByRole('dialog');
    await expect(resumeDialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(resumeDialog).toBeHidden();

    // Contact form empty-submit validation
    const submitBtn = page.locator('#contact button[type="submit"]').first();
    await submitBtn.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await submitBtn.click();
    await expect(page.locator('#contact')).toContainText(/fix the highlighted fields|Please enter|required/i);

    // Navbar navigation triggers contextual card
    const dismissBtn = page.locator('aside[aria-label] button[aria-label="Close contextual card"]');
    if (await dismissBtn.count()) await dismissBtn.click();
    await page.locator('header nav a').filter({ hasText: /^Contact$/i }).click();
    await expect(page.locator('aside[aria-label="LET’S CONNECT"]')).toBeVisible({ timeout: 8000 });
  });

  test('Developer: terminal command, constellation stability, architecture layers, and contextual card', async ({ page }) => {
    await page.goto('/developer', { waitUntil: 'load' });

    // Terminal interaction
    const termInput = page.locator('#spider-terminal input').first();
    await termInput.scrollIntoViewIfNeeded();
    await termInput.fill('skills');
    await termInput.press('Enter');
    await expect(page.locator('#spider-terminal')).toContainText('Spring Boot');

    // TechConstellation stability & node click
    const javaNode = page.locator('#spider-constellation button').filter({ hasText: /^Java 17$/i }).first();
    await javaNode.scrollIntoViewIfNeeded();
    await javaNode.click();
    await expect(page.locator('#spider-constellation')).toContainText('Core OOP, Collections');

    // Architecture layer switch
    const archBtn = page.locator('#architecture button').nth(1);
    await archBtn.scrollIntoViewIfNeeded();
    await archBtn.click();

    // Navbar navigation -> contextual card
    const dismissBtn = page.locator('aside[aria-label] button[aria-label="Close contextual card"]');
    if (await dismissBtn.count()) await dismissBtn.click();
    await page.locator('header nav a').filter({ hasText: /^Architecture$/i }).click();
    await expect(page.locator('aside[aria-label]').first()).toBeVisible({ timeout: 8000 });
  });

  test('Explore: sections present, navigation, and contextual card', async ({ page }) => {
    await page.goto('/explore', { waitUntil: 'load' });

    await expect(page.locator('#spider-hero')).toBeVisible();
    await expect(page.locator('#spider-featured-originals')).toBeVisible();
    await expect(page.locator('[data-spider-id="spider-skills"]')).toBeVisible();
    await expect(page.locator('#spider-journey')).toBeVisible();
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-spider-id="spider-about"]')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();

    const dismissBtn = page.locator('aside[aria-label] button[aria-label="Close contextual card"]');
    if (await dismissBtn.count()) await dismissBtn.click();
    await page.locator('header nav a').filter({ hasText: /^Projects$/i }).click();
    await expect(page.locator('aside[aria-label="PROJECT UNIVERSE"]')).toBeVisible({ timeout: 8000 });
  });
});
