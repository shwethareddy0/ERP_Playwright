import test from "@playwright/test";

test("verify Option in listbox", async ({ page }) => {
  //store expected option
  // let Expected_option = "crafts";
  let Expected_option = "hyderabad";
  let Item_Exist: boolean = false;
  await page.goto("https://www.ebay.com/");
  await page.waitForTimeout(3000);
  //store listbox
  const dropdown = page.locator("select#gh-cat");
  //get all options from listbox
  const alloptions = dropdown.locator("option");
  const alloptionstexts = await alloptions.allInnerTexts();
  console.log("No of options are: " + alloptionstexts.length);
  for (const element of alloptionstexts) {
    console.log(element); // prints all the elements until the expected option is located
    if (element.toLowerCase() === Expected_option.toLowerCase()) {
      Item_Exist = true;
      break;
    }
  }
  if (Item_Exist) {
    console.log(
      "Item found in listbox :" + Expected_option + " " + "Test Pass",
    );
  } else {
    console.log(
      "Item not found in listbox :" + Expected_option + " " + "Test Fail",
    );
  } //Item found in listbox :crafts Test Pass
  // Item not found in listbox :hyderabad Test Fail
});
