import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';

test.describe('OrangeHRM - Admin Module', () => {
  // test.beforeEach(async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();
  //   await loginPage.loginAsAdmin();
  //   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
  //   await page.waitForLoadState('networkidle');
  // });

    test('login and save state',async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    await page.waitForLoadState('networkidle');
    await page.context().storageState({ path: 'user1.json' });
  });
test.use({ storageState: 'user1.json' });

  test('should display User Management page', async ({ page }) => {
    await expect(page).toHaveURL(/.*admin\/viewSystemUsers.*/);
    await expect(page.locator('h5', { hasText: 'System Users' })).toBeVisible();
  });

  test('should display user table with records', async ({ page }) => {
    const table = page.locator('.oxd-table');
    await expect(table).toBeVisible();
    const rows = page.locator('.oxd-table-body .oxd-table-row');
    expect(await rows.count()).toBeGreaterThan(0);
  });

  test('should display Add User button', async ({ page }) => {
    const addButton = page.locator('button', { hasText: 'Add' });
    await expect(addButton).toBeVisible();
  });

  test('should navigate to Add User form', async ({ page }) => {
    await page.locator('button', { hasText: 'Add' }).click();
    await expect(page).toHaveURL(/.*admin\/saveSystemUser.*/);
    await expect(page.locator('h6', { hasText: 'Add User' })).toBeVisible();
  });

  test('should display search filters on User Management page', async ({ page }) => {
    await expect(page.locator('button', { hasText: 'Search' })).toBeVisible();
    await expect(page.locator('button', { hasText: 'Reset' })).toBeVisible();
  });

  test('should display User Role and Status dropdowns in search', async ({ page }) => {
    const dropdowns = page.locator('.oxd-select-wrapper');
    expect(await dropdowns.count()).toBeGreaterThan(0);
  });

  test('should show correct table columns in User Management', async ({ page }) => {
    const headers = page.locator('.oxd-table-header .oxd-table-cell');
    await expect(headers.filter({ hasText: 'Username' })).toBeVisible();
    await expect(headers.filter({ hasText: 'User Role' })).toBeVisible();
    await expect(headers.filter({ hasText: 'Status' })).toBeVisible();
  });

  test('should navigate to Job Titles page', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*admin\/viewJobTitleList.*/);
    await expect(page.locator('h5', { hasText: 'Job Titles' })).toBeVisible();
  });

  test('should navigate to Organization Structure page', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewOrganizationGeneralInformation');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*admin\/viewOrganizationGeneralInformation.*/);
  });

  test('should navigate to Locations page', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewLocations');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*admin\/viewLocations.*/);
    await expect(page.locator('h5', { hasText: 'Locations' })).toBeVisible();
  });

  test('should show validation on empty Add User form submit', async ({ page }) => {
    await page.locator('button', { hasText: 'Add' }).click();
    await page.waitForURL(/.*admin\/saveSystemUser.*/);
    await page.locator('button[type="submit"]').click();
    const requiredErrors = page.locator('.oxd-input-group .oxd-text--span', { hasText: 'Required' });
    await expect(requiredErrors.first()).toBeVisible();
  });
});
