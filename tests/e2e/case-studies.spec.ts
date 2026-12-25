import { test, expect } from '@playwright/test';

test.describe('Project Case Studies & Interactive Architecture', () => {
  test('CampusJobs: 6 architecture layers, 3 synthetic demos, GitHub and Live links', async ({ page }) => {
    await page.goto('/recruiter', { waitUntil: 'load' });

    const cjBtn = page.locator('#spider-campusjobs').getByRole('button', { name: /Project Details/i });
    await cjBtn.scrollIntoViewIfNeeded();
    await cjBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Problem Statement');
    await expect(dialog).toContainText('Interactive System Architecture');

    // Click all 6 CampusJobs architecture layers
    const layers = [
      { btn: /React \+ Vite/i, detail: 'RequireAuth' },
      { btn: /REST API/i, detail: '/api/resumes' },
      { btn: /Spring Boot/i, detail: 'EnvConfigValidator' },
      { btn: /Spring Security/i, detail: 'tokenVersion revocation' },
      { btn: /JPA \/ Hibernate/i, detail: 'StudentProfile' },
      { btn: /MySQL 8\.0/i, detail: 'Composite uniqueness' },
    ];
    for (const layer of layers) {
      await dialog.getByRole('button', { name: layer.btn }).first().click();
      await expect(dialog).toContainText(layer.detail);
    }

    // Test all 3 synthetic demo tabs (safe sample data only)
    await dialog.getByRole('button', { name: /JWT \+ tokenVersion Auth/i }).click();
    await expect(dialog).toContainText('<synthetic_jwt_token>');

    await dialog.getByRole('button', { name: /Application API Sample/i }).click();
    await expect(dialog).toContainText('/api/jobs/104/apply');

    await dialog.getByRole('button', { name: /Database Relations/i }).click();
    await expect(dialog).toContainText('CONSTRAINT uq_job_student');

    // Verify GitHub and Live links
    await expect(dialog.locator('a[href*="github.com/Nilay2214/campus-job"]').first()).toBeVisible();
    await expect(dialog.locator('a[href*="campus-job-amber.vercel.app"]').first()).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('Online Examination System: 4 architecture layers and 2 synthetic demos', async ({ page }) => {
    await page.goto('/recruiter', { waitUntil: 'load' });

    const oeBtn = page.locator('#spider-online-exam').getByRole('button', { name: /Project Details/i });
    await oeBtn.scrollIntoViewIfNeeded();
    await oeBtn.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const layers = [
      { btn: /MainApp/i, detail: 'Menu-driven Core Java' },
      { btn: /Exam Workflows/i, detail: 'MCQ question management' },
      { btn: /DAO \+ JDBC/i, detail: 'UserDAOImpl' },
      { btn: /DBUtil & MySQL/i, detail: 'DBUtil' },
    ];
    for (const layer of layers) {
      await dialog.getByRole('button', { name: layer.btn }).first().click();
      await expect(dialog).toContainText(layer.detail);
    }

    await dialog.getByRole('button', { name: /DAO \+ JDBC Pattern/i }).click();
    await expect(dialog).toContainText('DBUtil.getConnection()');

    await dialog.getByRole('button', { name: /MCQ Evaluation Flow/i }).click();
    await expect(dialog).toContainText('resultDAO.saveResult');

    await expect(dialog.locator('a[href*="github.com/Nilay2214/OnlineExamSystem"]').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});
