import { Page, Locator, expect } from '@playwright/test';

export class LeavePage {
  readonly page: Page;
  readonly pageHeader: Locator;
  readonly leaveListTable: Locator;
  readonly leaveTableRows: Locator;
  readonly applyLeaveLink: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly leaveTypeDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.leaveListTable = page.locator('.oxd-table');
    this.leaveTableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.applyLeaveLink = page.locator('.oxd-sidepanel-body a', { hasText: 'Apply' });
    this.searchButton = page.locator('button[type="submit"]');
    this.resetButton = page.locator('button[type="reset"]');
    this.fromDateInput = page.locator('input[placeholder="yyyy-dd-mm"]').first();
    this.toDateInput = page.locator('input[placeholder="yyyy-dd-mm"]').last();
    this.leaveTypeDropdown = page.locator('.oxd-select-text').first();
  }

  async gotoLeaveList() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList');
    await this.page.waitForLoadState('networkidle');
  }

  async gotoApplyLeave() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave');
    await this.page.waitForLoadState('networkidle');
  }

  async gotoMyLeave() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/myLeaveList');
    await this.page.waitForLoadState('networkidle');
  }

  async searchLeave(fromDate?: string, toDate?: string) {
    if (fromDate) await this.fromDateInput.fill(fromDate);
    if (toDate) await this.toDateInput.fill(toDate);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async resetSearch() {
    await this.resetButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectLeavePageVisible() {
    await expect(this.leaveListTable).toBeVisible();
  }
}
