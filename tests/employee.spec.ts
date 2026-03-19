import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { EmployeePage } from './pages/employee.page';

test.describe('OrangeHRM - Employee (PIM) Management', () => {
  let employeePage: EmployeePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    employeePage = new EmployeePage(page);
    await employeePage.goto();
  });

  test('should display the Employee List page', async ({ page }) => {
    await expect(page).toHaveURL(/.*pim\/viewEmployeeList.*/);
    await expect(employeePage.employeeTable).toBeVisible();
    await expect(employeePage.addEmployeeButton).toBeVisible();
  });

  test('should show employees in the table', async () => {
    const rowCount = await employeePage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('should show search filters on the Employee List page', async ({ page }) => {
    await expect(page.locator('.orangehrm-card-container').first()).toBeVisible();
    await expect(employeePage.searchButton).toBeVisible();
    await expect(employeePage.resetButton).toBeVisible();
  });

  test('should navigate to Add Employee page', async ({ page }) => {
    await employeePage.addEmployeeButton.click();
    await expect(page).toHaveURL(/.*pim\/addEmployee.*/);
    await expect(employeePage.firstNameInput).toBeVisible();
    await expect(employeePage.lastNameInput).toBeVisible();
  });

  test('should display correct columns in Employee table', async ({ page }) => {
    const headers = page.locator('.oxd-table-header .oxd-table-cell');
    await expect(headers.filter({ hasText: 'Employee Name' })).toBeVisible();
    await expect(headers.filter({ hasText: 'Employee Id' })).toBeVisible();
  });

  test('should search employee by name and find results', async () => {
    await employeePage.searchEmployee('Admin');
    const rowCount = await employeePage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('should reset search filter and show all employees', async () => {
    await employeePage.searchEmployee('XYZ');
    await employeePage.resetButton.click();
    await employeePage.page.waitForLoadState('networkidle');
    const rowCount = await employeePage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('should display Add Employee form with required fields', async ({ page }) => {
    await employeePage.gotoAddEmployee();
    await expect(employeePage.firstNameInput).toBeVisible();
    await expect(employeePage.middleNameInput).toBeVisible();
    await expect(employeePage.lastNameInput).toBeVisible();
    await expect(employeePage.saveButton).toBeVisible();
  });

  test('should show validation error when adding employee with empty name', async ({ page }) => {
    await employeePage.gotoAddEmployee();
    await employeePage.saveButton.click();
    const requiredErrors = page.locator('.oxd-input-group .oxd-text--span', { hasText: 'Required' });
    await expect(requiredErrors.first()).toBeVisible();
  });

  test('should have action buttons (edit/delete) in employee table rows', async ({ page }) => {
    await expect(page.locator('.oxd-table-body .oxd-icon-button').first()).toBeVisible();
  });

  test('should filter employees by Employment Status', async ({ page }) => {
    const employmentStatusDropdown = page.locator('.oxd-select-wrapper').first();
    await employmentStatusDropdown.click();
    const option = page.locator('.oxd-select-dropdown .oxd-select-option').first();
    await option.click();
    await employeePage.searchButton.click();
    await page.waitForLoadState('networkidle');
    await expect(employeePage.employeeTable).toBeVisible();
  });
});
