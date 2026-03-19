import { Page, Locator, expect } from '@playwright/test';

export class EmployeePage {
  readonly page: Page;
  readonly searchNameInput: Locator;
  readonly searchButton: Locator;
  readonly addEmployeeButton: Locator;
  readonly employeeTable: Locator;
  readonly employeeTableRows: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;
  readonly employeeIdInput: Locator;
  readonly noRecordsMessage: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchNameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchButton = page.locator('button[type="submit"]');
    this.addEmployeeButton = page.locator('button', { hasText: 'Add' });
    this.employeeTable = page.locator('.oxd-table');
    this.employeeTableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button[type="submit"]');
    this.employeeIdInput = page.locator('.oxd-input').nth(1);
    this.noRecordsMessage = page.locator('.oxd-table-card', { hasText: 'No Records Found' });
    this.resetButton = page.locator('button[type="reset"]');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await this.page.waitForLoadState('networkidle');
  }

  async gotoAddEmployee() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');
    await this.page.waitForLoadState('networkidle');
  }

  async searchEmployee(name: string) {
    await this.searchNameInput.fill(name);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async addEmployee(firstName: string, middleName: string, lastName: string) {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getTableRowCount(): Promise<number> {
    return await this.employeeTableRows.count();
  }

  async expectEmployeeInTable(name: string) {
    await expect(this.employeeTable).toContainText(name);
  }

  async expectNoRecordsFound() {
    await expect(this.page.locator('.orangehrm-horizontal-padding span', { hasText: 'No Records Found' })).toBeVisible();
  }
}
