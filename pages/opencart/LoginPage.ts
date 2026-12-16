 import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.navigateWithRetry(
      'https://tutorialsninja.com/demo/index.php?route=account/login',
    );
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(email: string, password: string) {
    await this.page.locator('input[name="email"]').fill(email);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.locator('input[value="Login"]').click();
  }

  async logout() {
    await this.navigateWithRetry(
      'https://tutorialsninja.com/demo/index.php?route=account/logout',
    );
    await this.page.waitForLoadState('domcontentloaded');
  }

  private async navigateWithRetry(url: string): Promise<void> {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        await this.page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 60000,
        });
        return;
      } catch (error) {
        if (attempt === 2) {
          throw error;
        }
        await this.page.waitForTimeout(1000);
      }
    }
  }
}