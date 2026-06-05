import test from "@playwright/test";

test("Counting Options on eBay", async ({ page }) => {
  await page.goto("https://www.ebay.com/");
  await page.waitForTimeout(3000);
  //store listbox onto one variable
  const dropdown = page.locator("select#gh-cat");
  //get all options from listbox
  const allOptions = dropdown.locator("option");
  //get all options text from listbox
  const allOptionsText = await allOptions.allInnerTexts();
  console.log("No of options in listbox : " + allOptionsText.length);
  for (const element of allOptionsText) {
    console.log(element);
  }
  await page.waitForTimeout(3000);
});
