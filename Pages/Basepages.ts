import {Locator, Page, expect} from "@playwright/test"
import { getLocator } from  "../tests/locators/Subscriptionlocator";


export class Basepage{

    protected page:Page;

    constructor(page : Page)
    {
        this.page =page;
    }

    protected locate(locator:any):Locator {
        return getLocator(this.page,locator)
    }

   async navigate(url:string):Promise<void>{
    await this.page.goto(url)
    }
async assertURL(expectedURL : string):Promise<void>{
    await expect(this.page).toHaveURL(expectedURL)
}
}