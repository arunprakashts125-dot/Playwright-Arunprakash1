import { Page, expect, Locator } from '@playwright/test'; 
import { Basepage } from './Basepages';
// Import TestConfig if it's defined in another file, adjust the path as needed
 

export class Flightbookingpage extends Basepage  {
     readonly page: Page;
    //Locators
    private readonly Mobilenumber:Locator;
   private readonly Model :Locator;
   private readonly Continuebutton:Locator;
    private readonly searchBtn: Locator;
    //Constructor
    constructor(page: Page) {
      super(page);
        this.page = page;
        this.Model = this.page.locator("section[data-cy=CommonModal_2]");
        this.Mobilenumber = this.Model.locator("input[placeholder='Enter Mobile Number']");
        this.Continuebutton = this.Model.getByRole('button', { name: 'Continue' });
      // Flight booking locators
    this.searchBtn = page.getByText("Search");
      
    }

    //Action methods
    async Entermobilenumber(Mobilenumber:string) {


await this.Mobilenumber.fill(Mobilenumber)
await this.Continuebutton.click();
await this.page.mouse.click(0,0)
 await this.Model.waitFor({state:'detached'})
}


async selectaccounttype(accounttype :string){
    const value = accounttype.toLowerCase().includes("personal")? "personal" : "MyBiz";

  this.Model.locator(`ul[data-cy=LoginFlowPopup_82] li[data-acctype= ${accounttype}]`).click();
    //await this.Mobilenumber.fill(Mobilenumber)
//await this.Continuebutton.click();
if(value==="personal"){

    await this.Model.locator("span[data-cy=closeModal]").click();
}
else {
await this.page.mouse.click(0,0)
 await this.Model.waitFor({state:'detached'})

}
}
// Select From city
  async selectFromCity( fromOption: string) {
    await this.page.locator(`input[data-cy="fromCity"]`).click();
    await this.page.getByRole("option", { name: fromOption }).click();
  }
 
  // Select To city
  async selectToCity( toOption: string) {
    await this.page.locator(`input[data-cy="toCity"]`).click();
    await this.page.getByRole("option", { name: toOption }).click();
  }
 
  // Select departure date
  async selectDepartDate(daysFromToday: number) {
    const dateLabel = getFormattedDate(daysFromToday);
    await this.page.getByRole("gridcell", { name: dateLabel }).click();
    await this.page.mouse.click(0, 0);
  }
 
  // Select return date
  async selectReturnDate(daysFromToday: number) {
    const dateLabel = getFormattedDate(daysFromToday);
    await this.page.getByText("ReturnTap to add a return").click();
    await this.page.getByRole("gridcell", { name: dateLabel }).click();
  }
 
  // Select fare type
  async selectFareType(fareType: string) {
    await this.page.getByText(fareType, { exact: true }).click();
   
  }
 
  // Click Search button
  async searchFlights() {
    await this.searchBtn.click();
    await expect(this.page).toHaveURL(/flight/);
  }

}

// New function added
export function getFormattedDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  // Format as "Mon, 24 Jun" or adjust as per your UI's expected format
  const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: '2-digit', month: 'short' };
  return date.toLocaleDateString('en-US', options).replace(',', '');
}