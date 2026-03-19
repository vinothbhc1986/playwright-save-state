import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly dashboardHeader: Locator;
  readonly sidebarMenu: Locator;
  readonly userDropdown: Locator;
  readonly logoutLink: Locator;
  readonly quickLaunchWidgets: Locator;
  readonly timeAtWorkWidget: Locator;
  readonly myActionsWidget: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeader = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.sidebarMenu = page.locator('.oxd-sidepanel');
    this.userDropdown = page.locator('.oxd-userdropdown');
    this.logoutLink = page.locator('.oxd-userdropdown-link', { hasText: 'Logout' });
    this.quickLaunchWidgets = page.locator('.orangehrm-quick-launch');
    this.timeAtWorkWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Time at Work' });
    this.myActionsWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'My Actions' });
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await this.page.waitForLoadState('networkidle');
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
    await this.page.waitForURL('**/auth/login**');
  }

  async navigateToMenu(menuName: string) {
    await this.page.locator('.oxd-nav-item', { hasText: menuName }).click();
  }

  async expectDashboardVisible() {
    await expect(this.page).toHaveURL(/.*dashboard.*/);
    await expect(this.sidebarMenu).toBeVisible();
  }

  async getUserName(): Promise<string> {
    const userNameEl = this.page.locator('.oxd-userdropdown-name');
    return (await userNameEl.textContent()) ?? '';
  }
}
