import test, { expect } from "@playwright/test";

test("Count Number of options", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/dropdowns");
  await page.waitForTimeout(3000);
  const dropdown = await page.locator("select#dropdown-menu");
  //get all options from Listbox
  const allOptions = dropdown.locator("option");
  //count all options in listbox
  const countOptions = await allOptions.count();
  //Remove the select a country as an option
  // const options: any = await allOptions.count() - 1;
  console.log("Number of options are : " + countOptions); //Number of options are : 247
  await expect(dropdown).toHaveCount(247);
  await page.waitForTimeout(3000);
  //get all the names of the options/options text
  const allOptionstext = await allOptions.allInnerTexts();
  //iterate all options
  for (const element of allOptionstext) {
    console.log(element.trim());
  }
});
