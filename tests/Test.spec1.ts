import { test, expect } from '@playwright/test';
import { getLocator, SubscriptionLocators } from '\Locator\subscription.locator.ts';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  await page.locator('div:nth-child(3) > a').first().click();

  await page.getByRole('link', { name: 'Create an account' }).click();
  await getLocator(page, SubscriptionLocators.emailInput).click();

  await page.getByRole('textbox', { name: 'Full Name' }).click();

  await page.getByRole('textbox', { name: 'Full Name' }).fill('satyam');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('tester@tester.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'SIGN UP' }).click();
});
