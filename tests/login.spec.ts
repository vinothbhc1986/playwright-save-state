import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { DashboardPage } from './pages/dashboard.page';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('OrangeHRM - Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should display the login page correctly', async ({ page }) => {
    await loginPage.expectLoginPageVisible();
    await expect(page).toHaveTitle(/OrangeHRM/);
    await expect(loginPage.logoImage).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.loginAsAdmin();
    const dashboard = new DashboardPage(page);
    await dashboard.expectDashboardVisible();
  });

  test('should show error message for invalid credentials', async () => {
    await loginPage.login('wrongUser', 'wrongPass');
    await loginPage.expectErrorMessage('Invalid credentials');
  });

  test('should show error when username is empty', async () => {
    await loginPage.login('', 'admin123');
    await expect(loginPage.page.locator('.oxd-input-group .oxd-text--span', { hasText: 'Required' }).first()).toBeVisible();
  });

  test('should show error when password is empty', async () => {
    await loginPage.login('Admin', '');
    await expect(loginPage.page.locator('.oxd-input-group .oxd-text--span', { hasText: 'Required' }).first()).toBeVisible();
  });

  test('should navigate to forgot password page', async ({ page }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/.*requestPasswordResetCode.*/);
    await expect(page.locator('h6', { hasText: 'Reset Password' })).toBeVisible();
  });

  test('should logout successfully after login', async ({ page }) => {
    await loginPage.loginAsAdmin();
    const dashboard = new DashboardPage(page);
    await dashboard.logout();
    await expect(page).toHaveURL(/.*auth\/login.*/);
    await loginPage.expectLoginPageVisible();
  });
});
