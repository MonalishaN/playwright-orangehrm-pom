import {  Page, expect } from '@playwright/test';
export class DemoQAPage {
  constructor(private page: Page) {}
  // --- Text Box ---`
    async fillTextBox(fullName: string, email: string, currentAddress: string, permanentAddress: string) {
     await this.page.goto('https://demoqa.com/text-box');
     await this.page.locator('#userName').fill(fullName);
     await this.page.locator('#userEmail').fill(email);
     await this.page.locator('#currentAddress').fill(currentAddress);
     await this.page.locator('#permanentAddress').fill(permanentAddress);
     await this.page.evaluate(() => (document.querySelector('#submit') as HTMLElement)?.click());
    }
      // --- Checkbox ---
      async selectCheckbox() {
    await this.page.goto('https://demoqa.com/checkbox', { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('heading', { name: 'Check Box' }).waitFor();
    await this.page.getByRole('checkbox', { name: ' Home' }).check();
      }
  // --- Radio Button ---
  async selectRadioButton(){
    await this.page.goto('https://demoqa.com/radio-button');
    await this.page.locator('#yesRadio').click();
  }
    // --- Alerts ---
    async handleSimpleAlerts(){ 
        await this.page.goto('https://demoqa.com/alerts');
        this.page.once('dialog', async dialog => {
      await dialog.accept();
    });
        await this.page.locator('#alertButton').click();
    }
    async handleConfirmAlerts(){
        await this.page.goto('https://demoqa.com/alerts');
        this.page.once('dialog', async dialog => {
        await dialog.accept();
    });
        await this.page.locator('#confirmButton').click();
    }
    async handlePromptAlerts(inputText: string){
        await this.page.goto('https://demoqa.com/alerts');
        this.page.once('dialog', async dialog => {
            await dialog.accept(inputText);
        });
        await this.page.getByRole('button', { name: 'Click me', exact: true }).nth(3).click();
    }
    // --- Frames ---
  async getFrameText() {
    await this.page.goto('https://demoqa.com/frames');
    const frame = this.page.frameLocator('#frame1');
    return await frame.locator('#sampleHeading').innerText();
  }
  // --- Practice Form ---
  async fillPracticeForm() {
    await this.page.goto('https://demoqa.com/automation-practice-form');
    await this.page.locator('#firstName').fill('Monalisha');
    await this.page.locator('#lastName').fill('Nayak');
    await this.page.locator('#userEmail').fill('monalisha@test.com');
    await this.page.locator('label[for="gender-radio-2"]').click();
    await this.page.locator('#userNumber').fill('9876543210');
    await this.page.locator('#dateOfBirthInput').fill('11/28/2011');
    await this.page.locator('#dateOfBirthInput').press('Enter');
    await this.page.locator('#subjectsInput').fill('Maths');
    await this.page.locator('#subjectsInput').press('Enter');
    await this.page.locator('label[for="hobbies-checkbox-2"]').click();
    await this.page.locator('#currentAddress').fill('Pune');
    await this.page.locator('#state').click();
    await this.page.getByText('NCR', { exact: true }).click();
    await this.page.locator('#city').click();
    await this.page.getByText('Delhi', { exact: true }).click();
    await this.page.locator('#submit').click();
  }
} 