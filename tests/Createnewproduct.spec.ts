// createproductpage.ts

import { test, expect, Page, chromium } from "@playwright/test";
import { getLocator, SubscriptionLocators } from "./Locators/Subscriptionlocator.ts";
import testData from "./data/testdata.json";
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
import { error } from "console";
import path from "path";
import { env } from "process";

// ───────────────────────────────────────────────
// Different context handling strategies:
// 1. Pass complete browser context → Scalable solution (recommended)
// 2. Pass only context → workable but limited
// 3. Pass nothing → fallback on default browser (can be flaky)
// ───────────────────────────────────────────────

// 🔹 Run this before *each* test → ensures Admin login happens every time
test.beforeEach('Admin login', async ({ page, context }) => {
  // Navigate to Admin Login Page
  await page.goto(ENV.adminURL);

  // Enter credentials from testData.json
  await getLocator(page, SubscriptionLocators.adminEmailInput).fill(testData.admin.email);
  await getLocator(page, SubscriptionLocators.adminPasswordInput).fill(testData.admin.password);

  // Click login button
  await getLocator(page, SubscriptionLocators.adminSigninButton).click();

  // Verify login success → should land on Admin page
  await expect(page).toHaveURL(/.*admin/);
});

// ───────────────────────────────────────────────
// Test Suite: Subscription Flow
// ───────────────────────────────────────────────
test.describe("Subscription Flow", () => {

  // 🔹 Test Case: Create a new product and verify details
  test("Create a new product and verify", async ({ page, context }) => {

    // Step 1: Navigate to "New Product" page
    await page.getByText('New Product').click();
    await expect(page).toHaveURL('http://localhost:3000/admin/products/new');

    // Step 2: Fill product details
    await page.getByPlaceholder('Name').fill('test name');
    await getLocator(page, SubscriptionLocators.SKUloc).fill('testsku');
    await getLocator(page, SubscriptionLocators.generalweightloc).fill('100');
    await getLocator(page, SubscriptionLocators.generalweightloc).fill('1'); // overwritten value

    // Optional Assertions for product details (commented out)
    // await expect(page.getByRole('textbox', { name: 'sku' })).toHaveValue('testsku');
    // await expect(page.getByRole('textbox', { name: 'price' })).toHaveValue('100');
    // await expect(page.getByRole('textbox', { name: 'weight' })).toHaveValue('1');

    // Step 3: Fill SEO / Search engine details
    await page.locator('#urlKey').fill('test Url');
    await page.locator('#metaTitle').fill('test metatitle');
    await page.locator('#metaKeywords').fill('test Keywords');
    await page.locator('#meta_description').fill('test description');

    // Assertions for SEO fields
    await expect(page.locator('#urlKey')).toHaveValue('test Url');
    await expect(page.locator('#metaTitle')).toHaveValue('test metatitle');
    await expect(page.locator('#metaKeywords')).toHaveValue('test Keywords');
    await expect(page.locator('#meta_description')).toHaveValue('test description');

    // Step 4: Product Status (Enabled / Disabled)
    const disabled = page.getByLabel('Disabled');
    const enabled = page.getByLabel('Enabled');

    // Ensure proper status selection
    if (!(await enabled.isChecked())) {
      await disabled.check({ force: true });
    }
    if (await disabled.isChecked()) {
      await enabled.uncheck({ force: true });
    }

    // Verify product is "Enabled"
    await expect(enabled).toBeChecked();

    // Step 5: Inventory → Quantity
    await page.getByLabel('Quantity').fill('2');
    await expect(page.getByLabel('Quantity')).toHaveValue('2');

    // Step 6: Select attributes (Color dropdown)
    await page.locator("select[id='attributes[0][value]']").selectOption('1');
    await page.locator("select[id='attributes[0][value]']").selectOption({ label: 'Black' });
    await page.locator("select[id='attributes[0][value]']").selectOption({ index: 3 });

    // Debug pause → stops execution & opens inspector
    page.pause();

    // Step 7: Select attributes (Size dropdown)
    await page.locator("select[id='attributes[1][value]']").selectOption('4');
    await page.locator("select[id='attributes[1][value]']").selectOption({ label: 'XL' });
    await page.locator("select[id='attributes[1][value]']").selectOption({ index: 2 });

    // Optional Assertion for Size
    // await expect(page.locator("select[id='attributes[1][value]']")).toHaveValue('4');

    // Step 8: Upload product image
    const fileinput = page.locator('#images input[type="file"]');
    const filepath = path.resolve(ENV.sysfileinput); // Path to sample image
    await fileinput.setInputFiles(filepath);

  });
});
