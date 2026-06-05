//non select listbox will not have select html tag
//developer may maintain other html tags like div,ul instead

import test from "@playwright/test";

test("Non select listbox", async ({ page }) => {
  await page.goto("https://gmail.com");
  await page.waitForTimeout(3000);

  //for non select listbox, click the liistbox to open
  await page.locator("div.VfPpkd-aPP78e").click();

  //get all items from listbox using xpath here
  const all_Items = await page
    .locator("//div[@jsname='xl07Ob']/ul/li")
    .allInnerTexts();
  console.log("No of Items are : " + all_Items.length); //No of Items are : 83
  //iterate all items
  // for (const element of all_Items) {
  //   console.log(element); //returns all 83 property value texts
  // }

  for (const key in all_Items) {
    const element = all_Items[key];
    // console.log(element);//returns all 83 property value texts
    console.log(key, element); //returns positions and postion values like below
    // No of Items are : 83
    // 0 Afrikaans
    // 1 azərbaycan
    // 2 bosanski
    // 3 català
    // 4 Čeština
    // 5 Cymraeg
  }
});
