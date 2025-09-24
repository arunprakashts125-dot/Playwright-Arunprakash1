import { test, expect, Page, chromium } from "@playwright/test";
import { getLocator, SubscriptionLocators } from "./Locators/Subscriptionlocator.ts";
import testData from "./data/testdata.json";
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
import { error } from "console";

// ───────────────────────────────────────────────────────────────
// Different ways of handling browser/page/context
// 1. Pass complete browser context → Scalable solution (recommended)
// 2. Pass only context → workable solution
// 3. Pass nothing → fallback on default browser (can be flaky)
// ───────────────────────────────────────────────────────────────

test("Handle by pages and context gracefully", async ({ page, context }) => {

    // 🔹 Step 1: Login as admin
    await page.goto(ENV.adminURL); // Navigate to admin URL from env config
    await getLocator(page, SubscriptionLocators.adminEmailInput).fill(testData.admin.email); // Enter admin email
    await getLocator(page, SubscriptionLocators.adminPasswordInput).fill(testData.admin.password); // Enter password
    await getLocator(page, SubscriptionLocators.adminSigninButton).click(); // Click Sign In button

    // 🔹 Step 2: Navigate to Products page
    await page.getByRole('link', { name: 'Products', exact: true }).click();

    // 🔹 Step 3: Open product in a new tab
    // `Promise.all` waits for the new page (tab) to open when clicking on product link
    const [page1] = await Promise.all([
        context.waitForEvent('page'), // Wait for a new page event in this browser context
        page.getByRole('link', { name: 'Striped Cotton Sweater'}).click({ button: 'middle' }) // Middle-click to open in new tab
    ]);

    // 🔹 Step 4: Perform actions on the new page
    await page1.getByLabel('Disabled').check();   // Check the "Disabled" checkbox
    await page1.getByLabel('Enabled').uncheck();  // Uncheck the "Enabled" checkbox

    // Example of filling input (commented out in your code):
    // await page1.getByRole('textbox', { name: 'Name' }).fill('test');
});
