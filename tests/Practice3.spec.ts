

import { test, expect } from '@playwright/test';

test('Copy Name field value and paste into Email field', async ({ page }) => {
  // Load your local HTML file
  await page.goto('http://localhost:5001/locator.html'); // <-- update path

  // Step 1: Enter some text in the Name field
  const nameInput = page.locator('#nameInput');
  await nameInput.fill('testcopy');

  // Step 2: Select all text using mouse
  await nameInput.click({ clickCount: 3 }); // triple-click selects text

  // Step 3: Copy text using keyboard
  await page.keyboard.press('Control+C'); 

  // Step 4: Paste into Email field
  const emailInput = page.locator('#emailInput');
  await emailInput.click();
  await page.keyboard.press('Control+V'); 

  // Step 5: Assert that email field contains copied text
  await expect(emailInput).toHaveValue('testcopy');
});
