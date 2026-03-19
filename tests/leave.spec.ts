import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { LeavePage } from './pages/leave.page';

test.describe('OrangeHRM - Leave Management', () => {
  let leavePage: LeavePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    leavePage = new LeavePage(page);
  });

  test('should display Leave List page', async ({ page }) => {
    await leavePage.gotoLeaveList();
    await expect(page).toHaveURL(/.*leave\/viewLeaveList.*/);
    await expect(leavePage.leaveListTable).toBeVisible();
  });

  test('should display Apply Leave page', async ({ page }) => {
    await leavePage.gotoApplyLeave();
    await expect(page).toHaveURL(/.*leave\/applyLeave.*/);
    await expect(page.locator('h6', { hasText: 'Apply Leave' })).toBeVisible();
  });

  test('should display leave type dropdown on Apply Leave page', async ({ page }) => {
    await leavePage.gotoApplyLeave();
    await expect(page.locator('.oxd-select-text')).toBeVisible();
  });

  test('should show from and to date fields on Apply Leave', async ({ page }) => {
    await leavePage.gotoApplyLeave();
    const dateInputs = page.locator('.oxd-date-input input');
    await expect(dateInputs.first()).toBeVisible();
  });

  test('should display validation error when submitting empty leave form', async ({ page }) => {
    await leavePage.gotoApplyLeave();
    await page.locator('button[type="submit"]').click();
    const requiredErrors = page.locator('.oxd-input-group .oxd-text--span', { hasText: 'Required' });
    await expect(requiredErrors.first()).toBeVisible();
  });

  test('should display My Leave list page', async ({ page }) => {
    await leavePage.gotoMyLeave();
    await expect(page).toHaveURL(/.*leave\/myLeaveList.*/);
    await expect(leavePage.leaveListTable).toBeVisible();
  });

  test('should show table headers on Leave List page', async ({ page }) => {
    await leavePage.gotoLeaveList();
    const headers = page.locator('.oxd-table-header .oxd-table-cell');
    await expect(headers).not.toHaveCount(0);
  });

  test('should have search and reset buttons on Leave List page', async ({ page }) => {
    await leavePage.gotoLeaveList();
    await expect(leavePage.searchButton).toBeVisible();
    await expect(leavePage.resetButton).toBeVisible();
  });

  test('should navigate to Leave Configuration', async ({ page }) => {
    await leavePage.gotoLeaveList();
    // Click on Leave menu to expand submenu
    const configureMenu = page.locator('.oxd-topbar-body-nav li', { hasText: 'Configure' });
    await configureMenu.click();
    await expect(page.locator('.oxd-dropdown-menu')).toBeVisible();
  });

  test('should navigate to Entitlements page', async ({ page }) => {
    await leavePage.gotoLeaveList();
    const entitlementsMenu = page.locator('.oxd-topbar-body-nav li', { hasText: 'Entitlements' });
    await entitlementsMenu.click();
    await expect(page.locator('.oxd-dropdown-menu')).toBeVisible();
  });
});
