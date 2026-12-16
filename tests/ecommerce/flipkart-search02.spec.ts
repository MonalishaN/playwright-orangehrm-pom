import { test } from '@playwright/test';
import { FlipkartSearchPage } from '../../pages/flipkart-search.page';

test('search for Mobilephone and verify Samsung Galaxy A54 5G', async ({ page }) => {
  const flipkartSearchPage = new FlipkartSearchPage(page);
  await flipkartSearchPage.open();
  await flipkartSearchPage.searchFor('Mobilephone');
  await flipkartSearchPage.expectProductListed('Samsung Galaxy A54 5G');
});