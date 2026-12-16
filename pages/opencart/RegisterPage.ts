 import { expect ,Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async open() {
    const registerUrl =
      'https://tutorialsninja.com/demo/index.php?route=account/register';

    await this.navigateWithRetry(registerUrl);
    await expect(this.page.locator('#input-firstname')).toBeVisible({ timeout: 30000 });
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

  async registerCustomer(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
     telephone = '9876543210',
  ): Promise<void> {
    await this.page.locator('input[name="firstname"]').waitFor({ timeout: 15000 });
    await this.page.locator('input[name="firstname"]').fill(firstName);
    await this.page.locator('input[name="lastname"]').fill(lastName);
    await this.page.locator('input[name="email"]').fill(email);
     await this.page.locator('input[name="telephone"]').fill(telephone);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.locator('input[name="confirm"]').fill(password);

    await this.page.evaluate(() => {
      const el = document.querySelector('input[name="agree"]') as HTMLInputElement | null;
      if (el && !el.checked) {
        el.scrollIntoView();
        el.click();
      }
    });

    await this.page.evaluate(() => {
      const btn = document.querySelector('input[value="Continue"]') as HTMLInputElement | null;
      if (btn) {
        btn.scrollIntoView();
        btn.click();
      }
    });
  }
}