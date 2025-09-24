import {Basepage} from "./Basepages";
import {test,expect} from "@playwright/test";
// Correct the import path and file extension if needed
import { SubscriptionLocators } from "../tests/locators/Subscriptionlocator";
import { ENV } from "../tests/utils/env.ts";

import path from "path";


export class Createnewproductpage extends Basepage{

    async clickonproduct()
    {
await this.locate(SubscriptionLocators.Productclick).click();
    }

    async Fillgeneraiinfo(name:string,SKU:string,genaralprice:number,Generalweight:number)
    {
   await this.locate(SubscriptionLocators.Nameloc).fill(name);
   await this.locate(SubscriptionLocators.SKUloc).fill(SKU);
   await this.locate(SubscriptionLocators.genaralPriceloc).fill(genaralprice.toString());
   await this.locate(SubscriptionLocators.generalweightloc).fill(Generalweight.toString());
    }

    async productstatusradio()
    {
    const disabled = this.page.getByLabel('Disabled');
  const enabled = this.page.getByLabel('Enabled');
// Check/uncheck the Status radio button
    if(!(await this.page.getByLabel('Enabled').isChecked()))
{
  await disabled.check({force:true});
}
  if((await this.page.getByLabel('Disabled').isChecked())) { 
   await  enabled.uncheck({force:true});
   };

}
     async selectAttributesdropdown(){
    //color
        await this.locate(SubscriptionLocators.color).selectOption('1' );
          await this.locate(SubscriptionLocators.color).selectOption({label:'Black'} );
            await this.locate(SubscriptionLocators.color).selectOption({index:3} );
            //Size
            await this.locate(SubscriptionLocators.sizeloc).selectOption('4' );
             await this.locate(SubscriptionLocators.sizeloc).selectOption({label:'XL'} );
              await this.locate(SubscriptionLocators.sizeloc).selectOption({index:2} );

     }
     async uploaddocument(){
const fileinput = this.locate('#images input[type="file"]');
// Replace 'process.env.SYS_FILE_INPUT' with your actual environment variable name
const filepath = path.resolve(ENV.sysfileinput);

 await fileinput.setInputFiles(filepath);

     }

     async searchengineoptimize(url:string,metatitle:string,metakeyword:string,metadescription:string){

        await this.locate(SubscriptionLocators.UrlKeyloc).fill(url);
         await this.locate(SubscriptionLocators.Metattitleloc).fill(metatitle);
          await this.locate(SubscriptionLocators.Metakeywordsloc).fill(metakeyword);
           await this.locate(SubscriptionLocators.Metadescriptionloc).fill(metadescription);

     }


}

export const SubscriptionLocators = {
  navSignup: string;
  linkCreateAccount: RoleLocator;
  fullNameInput: RoleLocator;
  emailInput: RoleLocator;
  passwordInput: RoleLocator;
  // ... other properties ...
  color: string, // Add the correct selector for the color dropdown
  sizeloc: string, // Add the correct selector for the size dropdown if missing
  dynamicCustomerEmailCell: (email: string) => RoleLocator;
};


