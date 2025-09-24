import { test, expect, Page, chromium } from "@playwright/test";
import { getLocator, SubscriptionLocators } from "./Locators/Subscriptionlocator.ts";
import testData from "./data/testdata.json";
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
import { error } from "console";




test("Handle frames  operations ", async ({ page }) => {
 
await page.goto('http://localhost:5001/locator.html');

const frame= page.frameLocator('[data-testid="iframe-demo"]');
await frame.getByRole('textbox',{name:'Type inside iframe:'}).fill('test');
const valuess= await frame.getByRole('textbox',{name:'Type inside iframe:'}).inputValue();
console.log(valuess);
const submitbtn = await frame.getByRole('button',{name:'Submit'}).click();
await page.pause();
 
});





test('Validate all course dropdown values', async ({ page }) => {
  // Load your HTML file (replace with actual path or hosted URL)
  await page.goto('http://localhost:5001/locator.html');

  const courseInput = page.locator('#courseInput');
  const courseOptions = ['Playwright', 'Selenium', 'Cypress', 'Manual Testing'];

  for (const option of courseOptions) {
    
    // Fill with current option
    await courseInput.fill(option);

    // Assert input has the value
    await expect(courseInput).toHaveValue(option);

    console.log(` Verified course: ${option}`);
  }
});

test('Validate Pricing Dropdown in evershopIO', async ({ page }) => {

    //  User navigates to homepage
    
      await page.goto(ENV.Weburl);
//  Click dropdown to open options
  const dropdownButton = page.getByText(/Pay (monthly|yearly)/);

  await dropdownButton.click();

  //  Get all dropdown options
  const options = page.locator('.block'); 
  const optionCount = await options.count();

  for (let i = 0; i < optionCount; i++) {
   
    const option = options.nth(i);
    const optionText = await option.textContent();

    console.log(`Selecting option: ${optionText}`);

  

// Select the option
    await option.click();

        //  Validate that selected option is now visible in the dropdown button
    await expect(dropdownButton).toHaveText(optionText || '');

    // // Click dropdown again (reopen if it closes after selection)
  
      await dropdownButton.click();
   
    
  }

    });

  

   test("Handle chaining locators using filter", async ({ page, context }) => {
 
  // Login As admin
  await page.goto(ENV.baseURL);


 
 
  await page.locator('.listing-tem').filter({has: page.locator('.product-name' ,{ hasText:'Floral Maxi Dress' }),})
 
  .filter({has: page.locator('.sale-price',{ hasText:"$100.00"})}).click();
 
  });
  

