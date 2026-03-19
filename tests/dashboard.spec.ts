import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { DashboardPage } from './pages/dashboard.page';

test.describe('OrangeHRM - Dashboard', () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    dashboard = new DashboardPage(page);
  });

  test('should display the dashboard after login', async ({ page }) => {
    await dashboard.expectDashboardVisible();
    await expect(page).toHaveTitle(/OrangeHRM/);
  });

  test('should show the Quick Launch widgets', async ({ page }) => {
    await expect(dashboard.quickLaunchWidgets).toBeVisible();
  });

  test('should show correct logged-in username', async () => {
    const userName = await dashboard.getUserName();
    expect(userName.trim()).toBeTruthy();
  });

  test('should display the sidebar navigation menu', async () => {
    await expect(dashboard.sidebarMenu).toBeVisible();
  });

  test('should navigate to Admin module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('Admin');
    await expect(page).toHaveURL(/.*admin.*/);
    await expect(page.locator('h6', { hasText: 'User Management' })).toBeVisible();
  });

  test('should navigate to PIM module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('PIM');
    await expect(page).toHaveURL(/.*pim.*/);
  });

  test('should navigate to Leave module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('Leave');
    await expect(page).toHaveURL(/.*leave.*/);
  });

  test('should navigate to Time module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('Time');
    await expect(page).toHaveURL(/.*time.*/);
  });

  test('should navigate to Recruitment module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('Recruitment');
    await expect(page).toHaveURL(/.*recruitment.*/);
  });

  test('should navigate to My Info module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('My Info');
    await expect(page).toHaveURL(/.*pim\/viewMyDetails.*/);
  });

  test('should navigate to Performance module from sidebar', async ({ page }) => {
    await dashboard.navigateToMenu('Performance');
    await expect(page).toHaveURL(/.*performance.*/);
  });

  test('should open user dropdown menu on click', async ({ page }) => {
    await dashboard.userDropdown.click();
    await expect(page.locator('.oxd-userdropdown-link', { hasText: 'Logout' })).toBeVisible();
    await expect(page.locator('.oxd-userdropdown-link', { hasText: 'My Info' })).toBeVisible();
  });

  test('should logout from the user dropdown', async ({ page }) => {
    await dashboard.logout();
    await expect(page).toHaveURL(/.*auth\/login.*/);
  });
});
