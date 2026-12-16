import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Automationexercise/LoginPage';
import { users } from '../utils/users';

test('3 users sima, rima, vima login at same time', async ({ browser }) => {
  test.setTimeout(300000);

  const contexts = await Promise.all(
    users.map(() => browser.newContext())
  );

  try {
    const pages = await Promise.all(
      contexts.map(context => context.newPage())
    );

    await Promise.all(
      pages.map(async (page, index) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users[index].email, users[index].password);
      })
    );

    for (let i = 0; i < pages.length; i++) {
      const loggedIn = pages[i].locator('a:has-text("Logged in as")');
      const errorMsg = pages[i].locator(
        'p:has-text("Your email or password is incorrect")'
      );

      await expect(errorMsg).not.toBeVisible();
      await expect(loggedIn).toBeVisible();
      console.log(`${users[i].email} - Logged in successfully`);
    }
     await contexts[0].storageState({ path: 'utils/sima-cookies.json' });
  await contexts[1].storageState({ path: 'utils/rima-cookies.json' });
  await contexts[2].storageState({ path: 'utils/vima-cookies.json' });
  } finally {
    await Promise.allSettled(contexts.map(context => context.close()));
  }
});