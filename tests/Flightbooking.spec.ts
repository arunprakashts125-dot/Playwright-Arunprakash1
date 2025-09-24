import { test } from "@playwright/test";
import { Flightbookingpage} from "../Pages/Flightbookingpage"
import { getTestData } from "./utils/excelUtils";
 
interface TestData {
  mobileNumber: string | number;
  accountType: string;
  fromInputName: string;
  fromOption: string;
  toInputName: string;
  toOption: string;
  departDate: number;
  returnDate: number;
  fareType: string;
}
 
const testData = getTestData("flightbook.xlsx", "flightbook") as TestData[];
console.log(testData); // To print excel in json format
 
for (const data of testData) {
  test(`@BookingFlight booking for ${data.fareType}`, async ({ page }) => {
    const flightPage = new Flightbookingpage(page);
 
    await flightPage.navigate("https://www.makemytrip.com/");
    await flightPage.Entermobilenumber(String(data.mobileNumber));
    await flightPage.selectaccounttype(String(data.accountType));
 
 
    await flightPage.selectFromCity( String(data.fromOption));
    await flightPage.selectToCity(String(data.toOption));
 
 
   await flightPage.selectDepartDate(Number(data.departDate)); // today
   await flightPage.selectReturnDate(Number(data.returnDate)); // tomorrow
    await flightPage.selectFareType(String(data.fareType));
    await flightPage.searchFlights();
  });
}