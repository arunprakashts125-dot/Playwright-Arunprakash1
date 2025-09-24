//signuppage.ts
import {Basepage} from "./Basepages";
import {test,expect} from "@playwright/test";

// Update the import path below to the correct relative location of SubscriptionLocators.ts

import { SubscriptionLocators } from "../tests/locators/Subscriptionlocator";

import path from "path";

export class Signuppage extends Basepage{

    async openSignupform(){

       await this.locate(SubscriptionLocators.navSignup).nth(1).click();
             await expect(this.locate(SubscriptionLocators.linkCreateAccount)).toBeEnabled();
             this.locate( SubscriptionLocators.linkCreateAccount).click();
          

 }
        async registerUser(name:string,Email:string,Password:string){
  await this.locate( SubscriptionLocators.fullNameInput).fill(name);
      await this.locate( SubscriptionLocators.emailInput).fill(Email);
      await this.locate( SubscriptionLocators.passwordInput).fill(Password);
      await this.locate( SubscriptionLocators.signupButton).click();

        }
   
}