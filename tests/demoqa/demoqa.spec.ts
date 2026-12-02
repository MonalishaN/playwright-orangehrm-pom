 import {test , expect} from '@playwright/test';
import { DemoQAPage } from '../../pages/DemoQAPage/DemoQAPage';
test.describe('DemoQA Tests', () => {
  test('1, Text Box Form', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    await demoQAPage.fillTextBox('Monalisha  ', 'monalisha@example.com','pune','India');
    await expect(page.locator('#output #name')).toContainText('Monalisha');
    await expect(page.locator('#output #email')).toContainText('monalisha@example.com');
    await expect(page.locator('#output #currentAddress')).toContainText('pune');
    await expect(page.locator('#output #permanentAddress')).toContainText('India');
     
  }) 
  test('2, checkbox - selecthome', async ({ page }) => {
    test.setTimeout(60000); // Give this test 60 sec, not 30 sec
    
    const demoQAPage = new DemoQAPage(page);
    await demoQAPage.selectCheckbox();
    await expect(page.locator('#result')).toContainText('home');
})
  test('3, radio button - selectyes', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    await demoQAPage.selectRadioButton();
    await expect(page.locator('.mt-3')).toContainText('You have selected');
  })
  test('4, simple alert', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    const dialogPromise = page.waitForEvent('dialog');
    await demoQAPage.handleSimpleAlerts();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('You clicked a button');
  })
  test('5, confirm alert', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    await demoQAPage.handleConfirmAlerts();
    await expect(page.locator('#confirmResult')).toContainText('You selected Ok');
  })
  test('6, prompt alert', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    await demoQAPage.handlePromptAlerts('Monalisha');
    await expect(page.locator('#promptResult')).toContainText('You entered Monalisha');
  })
  test('7, frame', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    const frameText = await demoQAPage.getFrameText();
    await expect(frameText).toBe('This is a sample page');
  })
  test('8, practice form', async ({ page }) => {
    const demoQAPage= new DemoQAPage(page);
    await demoQAPage.fillPracticeForm();
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#userEmail')).toBeVisible();
    await expect(page.locator('#gender-radio-2')).toBeVisible();
    await expect(page.locator('#userNumber')).toBeVisible();
    await expect(page.locator('#dateOfBirthInput')).toBeVisible();
    await expect(page.locator('#subjectsInput')).toBeVisible();
    await expect(page.locator('#hobbies-checkbox-1')).toBeVisible();
    await expect(page.locator('#hobbies-checkbox-2')).toBeVisible();
    await expect(page.locator('#hobbies-checkbox-3')).toBeVisible();
    await expect(page.locator('#example-modal-sizes-title-lg')).toContainText('Thanks for submitting the form');
  })
});