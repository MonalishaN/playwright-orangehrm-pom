import { test, expect } from '@playwright/test';

/*test.use({
  storageState: 'utils/rima-cookies.json', // <-- using Rima's login
});
*/
test('Rima is already logged in, no login needed', async ({ page }) => {
  await page.goto('https://www.automationexercise.com');

  // If cookies work, you will see "Logged in as Rima" on top
  await expect(page.getByText('Logged in as')).toBeVisible();
});