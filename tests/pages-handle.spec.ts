import { test, expect, Page, chromium } from "@playwright/test";
import { getLocator, SubscriptionLocators } from "./Locators/Subscriptionlocator.ts";
import testData from "./data/testdata.json";
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
import { error } from "console";
 
 
// pass complete browser context - 1 solution{ scalable }
// pass context -solution
// pass nothing -browser (flaky)
 
test("Handle by pages and context gracefully", async ({ page, context }) => {
 
    //Login As admin
    await page.goto(ENV.adminURL);
    await getLocator(page, SubscriptionLocators.adminEmailInput).fill(testData.admin.email);
    await getLocator(page, SubscriptionLocators.adminPasswordInput).fill(testData.admin.password);
    await getLocator(page, SubscriptionLocators.adminSigninButton).click();
 
    //click on product
    await page.getByRole('link', { name: 'Products', exact: true }).click();
 
    const [page1] = await Promise.all([context.waitForEvent('page'),
    await page.getByRole('link', { name: 'Striped Cotton Sweater'}).click({ button: 'middle' })
    ]);
    await page1.getByLabel('Disabled').check();
  await page1.getByLabel('Enabled').uncheck();  //  await page1.getByRole('textbox', { name: 'Name' }).fill('test');

});
 