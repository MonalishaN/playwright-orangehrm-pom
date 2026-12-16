import { test, expect } from '../../fixtures/base.fixture';

test('OpenCart - Registration, Login and Product Purchase Flow', async ({
  page,
  opencartRegisterPage,
  opencartLoginPage,
  opencartSearchPage,
  opencartCartPage,
}) => {
  test.setTimeout(180000);

  // Test data
  const firstName = 'Test';
  const lastName = 'Customer';
  const email = `testuser${Date.now()}@example.com`;
  const telephone = '9876543210';
  const password = 'Test@12345';

  // STEP 1-3: Open registration and register the customer
  await opencartRegisterPage.open();
  await opencartRegisterPage.registerCustomer(
    firstName,
    lastName,
    email,
    password,
    telephone,
  );

  // STEP 4: Verify registration success
  await expect(
    page.getByRole('heading', { name: 'Your Account Has Been Created!' })
  ).toBeVisible();

  // STEP 5: Continue and log out
  await page.getByRole('link', { name: 'Continue' }).click();
  await opencartLoginPage.logout();
  await expect(
    page.getByRole('heading', { name: 'Account Logout' })
  ).toBeVisible();

  // STEP 6: Login with the registered account
  await page.getByRole('link', { name: 'Continue' }).click();
  await opencartLoginPage.open();
  await opencartLoginPage.login(email, password);

  await expect(
    page.locator('#content').getByRole('heading', { name: 'My Account', exact: true })
  ).toBeVisible();

  // STEP 7: Search for a product
  await opencartSearchPage.searchForProduct('MacBook');

  await expect(page.getByText('MacBook', { exact: true }).first()).toBeVisible();

  // STEP 8: Open product details
  await opencartSearchPage.openFirstProduct('MacBook');

  await expect(
    page.getByRole('heading', { name: 'MacBook' })
  ).toBeVisible();

  // STEP 9: Add product to cart
  await opencartSearchPage.addProductToCart();

  // STEP 10: Verify success message
  await expect(page.locator('.alert-success').filter({ hasText: 'Success' })).toContainText(
  'Success: You have added MacBook to your shopping cart!',
  { timeout: 30000 }
);
  // STEP 11: Open shopping cart
  await opencartCartPage.openCart();

  // STEP 12: Verify cart details
  await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  await opencartCartPage.verifyProductInCart('MacBook');

  // Stop here: do not confirm an actual order or payment.
});