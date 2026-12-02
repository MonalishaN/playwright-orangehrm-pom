import { test, expect } from '../../fixtures/base.fixture';

test.setTimeout(120000);

test('OpenCart registration, login, and purchase flow', async ({
  page,
  opencartRegisterPage,
  opencartLoginPage,
  opencartSearchPage,
  opencartCartPage,
}) => {
  const timestamp = Date.now();
  const email = `test+${timestamp}@gmail.com`;
  const firstName = 'Test';
  const lastName = `User${timestamp}`;
  const password = 'Test@12345';

  await opencartRegisterPage.open();
  await opencartRegisterPage.registerCustomer(
    firstName,
    lastName,
    email,
    password,
  );

  await expect(page.getByText('Your Account Has Been Created!')).toBeVisible();

  await opencartLoginPage.logout();
  await expect(
    page.getByRole('heading', { name: /account logout/i }),
  ).toBeVisible();

  await opencartLoginPage.open();
  await opencartLoginPage.login(email, password);
  await expect(
    page.locator('#content').getByRole('heading', { name: /my account/i, exact: true }),
  ).toBeVisible();

  await opencartSearchPage.searchForProduct('MacBook');
  await opencartSearchPage.openFirstProduct('MacBook');
  await expect(
    page.getByRole('heading', { name: 'MacBook', exact: true }),
  ).toBeVisible();

  await opencartSearchPage.addProductToCart();
  await expect(page.locator('.alert-success')).toContainText(
    'Success: You have added MacBook to your shopping cart!',
  );

  await opencartCartPage.openCart();
  await opencartCartPage.verifyProductInCart('MacBook');
});
