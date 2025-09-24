import { test, expect } from "@playwright/test";

import testData from "../tests/data/testdata.json"
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
import {Signuppage} from "../Pages/Signuppage.ts"
import { AdminPage } from "../Pages/AdminPage.ts";
import { Createnewproductpage } from "../Pages/Createnewproductpage.ts";
import user from "./data/testdataform.json";
import { CoupenPage } from "../Pages/Couponpage.ts";
import { generateRandomCoupen, generateRandomEmail } from "./utils/helper";

test.describe("Subscription flow POM", () => {
    test.beforeEach(async ({ page }) => {
           const adpage = new AdminPage(page);
        await page.goto(ENV.adminURL);
        await adpage.loginAdmin(testData.admin.email, testData.admin.password);
    //await expect(page.getByText('Let Us Help You Succeed -')).toBeVisible();

   
  });

//   user.forEach((Users) => {
// test(`Sign up form for new user creation ${Users.name}`, async ({ page }) => {
//     const signupPage = new Signuppage(page);

//     const randomemail = helper.generateRandomEmail(testData.user.email);

//     //TestSteps

//     await signupPage.navigate(ENV.baseURL);
//     await signupPage.openSignupform();
//     await signupPage.registerUser(Users.name, randomemail, Users.Password);
// });

   
    test.only("Create new product",async ({page}) =>{


  
        const newproduct = new Createnewproductpage(page);
         await newproduct.clickonproduct();
        await newproduct.Fillgeneraiinfo("test","testsku",234, 3);
       
        await newproduct.productstatusradio();
        await newproduct.searchengineoptimize("rrqrq","testtitle","testkeyword","testdescription");
        await newproduct.selectAttributesdropdown();
        await newproduct.uploaddocument();
    });

    test("New Coupen Creation Page", async ({ page }) => {

 
      const randomCoupen = generateRandomCoupen(testData.CoupenData.Code);
 
        // const adminpage = new AdminPage(page);
        // await adminpage.navigate(ENV.adminURL);
 
        // await adminpage.loginAdmin(testData.admin.email,
        //     testData.admin.password)
 
        const couponpage = new CoupenPage(page);
        await couponpage.createCoupon(randomCoupen,
        testData.CoupenData.Description,
        testData.CoupenData.amount,
        testData.CoupenData.StartDate,
        testData.CoupenData.EndDate,
        testData.CoupenData.minpurchaseamount,
        testData.CoupenData.minpurchaseqty);
 

   });
    });  


