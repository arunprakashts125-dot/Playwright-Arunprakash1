 
import { Given,When,Then,Before,After } from "@cucumber/cucumber";
import { chromium,Browser,Page } from "@playwright/test";
import { Signuppage } from "../../Pages/Signuppage";
import { AdminPage } from  "../../Pages/AdminPage";
import { ENV } from "../utils/env";
import testData from "../data/testData.json";
import { generateRandomEmail } from "../utils/helper";
 
 
 
let browser:Browser;
let page:Page;
let signupPage:Signuppage;
 
Before( async function()
{
  browser=await chromium.launch({headless:false});
  const context= await browser.newContext();
   page=await context.newPage();
});
 
 
Given ("I open the signin page", async function()
 {
 
     signupPage = new Signuppage(page);
    await signupPage.navigate(ENV.baseURL);
 
});
 
When ("I open new subs  provide data name{string} ,email{string} , and password{string}",
  async function(name: string, Email: string, Password: string){
      const randomEmail = generateRandomEmail(testData.user.email);
       await signupPage.openSignupform();
      await signupPage.registerUser(name, randomEmail, Password);
});
 
Then ("I should be regesterwd as new user.",async function()
{
  await  signupPage.assertURL(`${ENV.baseURL}/admin`)
});
 
 
 
 