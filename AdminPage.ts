//signuppage.ts
import {Basepage} from "./Basepages"
import {test,expect} from "@playwright/test"
import { SubscriptionLocators } from "../tests/locators/Subscriptionlocator";

export class AdminPage extends Basepage {

    async loginAdmin(email:string,Password:string)
    {
        await this.locate( SubscriptionLocators.adminEmailInput).fill(email);
      await this.locate( SubscriptionLocators.adminPasswordInput).fill(Password);
      await this.locate( SubscriptionLocators.adminSigninButton).click();
    }
    
}