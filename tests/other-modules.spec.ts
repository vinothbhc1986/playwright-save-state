import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';

test.describe('OrangeHRM - Recruitment Module', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewJobVacancy');
    await page.waitForLoadState('networkidle');
  });

  test('should display Job Vacancy list page', async ({ page }) => {
    await expect(page).toHaveURL(/.*recruitment.*/);
    await expect(page.locator('.oxd-table')).toBeVisible();
  });

  test('should display Add Job Vacancy button', async ({ page }) => {
    await expect(page.locator('button', { hasText: 'Add' })).toBeVisible();
  });

  test('should navigate to Add Vacancy form', async ({ page }) => {
    await page.locator('button', { hasText: 'Add' }).click();
    await expect(page).toHaveURL(/.*recruitment\/addJobVacancy.*/);
  });

  test('should display candidates list page', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*recruitment\/viewCandidates.*/);
    await expect(page.locator('.oxd-table')).toBeVisible();
  });

  test('should display search fields on vacancy page', async ({ page }) => {
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator('button[type="reset"]')).toBeVisible();
  });
});

test.describe('OrangeHRM - My Info Module', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewMyDetails');
    await page.waitForLoadState('networkidle');
  });

  test('should display My Info page', async ({ page }) => {
    await expect(page).toHaveURL(/.*pim\/viewMyDetails.*/);
    await expect(page.locator('.orangehrm-card-container').first()).toBeVisible();
  });

  test('should have Personal Details tab visible', async ({ page }) => {
    await expect(page.locator('.orangehrm-tabs-wrapper')).toBeVisible();
  });

  test('should show employee name fields', async ({ page }) => {
    await expect(page.locator('input[name="firstName"]')).toBeVisible();
    await expect(page.locator('input[name="lastName"]')).toBeVisible();
  });
});

test.describe('OrangeHRM - Performance Module', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
  });

  test('should navigate to My Trackers', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchPerformanceTracker');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*performance.*/);
  });

  test('should navigate to Manage Reviews', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchPerformanceReview');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*performance.*/);
  });

  test('should display search filters on Manage Reviews page', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchPerformanceReview');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });
});

test.describe('OrangeHRM - Directory Module', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory');
    await page.waitForLoadState('networkidle');
  });

  test('should display the Directory page', async ({ page }) => {
    await expect(page).toHaveURL(/.*directory.*/);
  });

  test('should show employee cards or list', async ({ page }) => {
    // Directory shows employee cards
    await expect(page.locator('.orangehrm-directory-card').first().or(
      page.locator('.oxd-table').first()
    )).toBeVisible({ timeout: 10000 });
  });

  test('should display search functionality', async ({ page }) => {
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });
});
