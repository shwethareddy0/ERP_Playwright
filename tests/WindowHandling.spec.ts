// Multiple tabs or windows - "popup" event - page.waitForEvent("popup")

import test from "@playwright/test";

// step by step process to handle multiple tabs/windows using PW:

// 1. Launch the url
// 2. Wait for "popup" event to appear on the page - page.waitForEvent("popup")
// 3. Identify and click on the element which is responsible for genrate of "poppup" event on the webpage
// 4. We can store the final result of const newPage=await page.waitForEvent("popup")
// 5. Perform any action on the new tab/window, we must use newPage object
// 6. Come back to main/original page and perform the action by ising "page" fixture

// test("Multiple Window", async ({ page }) => {
//   //launch the url
//   await page.goto("https://gmail.com");
//   await page.waitForTimeout(3000);
//   //wait for "popup event to appear on the page"
//   const page1 = page.waitForEvent("popup");
//   //click on Help link for generation of "popup event"
//   await page.locator("a[target='_blank']").nth(1).click();
//   await page.waitForTimeout(3000);
//   //Waiting for the final result of waitForEvent("popup")
//   const helpPage = await page1;
//   //click on "Community" menu item in child window
//   await helpPage.locator("a[data-stats-id='accounts:community']").click();
//   await page.waitForTimeout(3000);
//   console.log("Child Window Title is ::" + (await helpPage.title())); //Child Window Title is ::Google Account Community
//   await page.waitForTimeout(3000);
//   helpPage.close();
//   //switch to parent page
//   await page.bringToFront();
//   await page.locator("input#identifierId").fill("shwetha.reddy0@gmail.com");
//   console.log("Parent window title is ::" + (await page.title())); //Parent window title is ::Gmail
//   await page.waitForTimeout(3000);
// });

test("handling all child windows", async ({ page }) => {
  await page.goto("https://gmail.com");
  await page.waitForTimeout(2000);
  //handle help window
  const helppromise = page.waitForEvent("popup");
  //click help link
  await page.locator("a[target='_blank']").nth(1).click();
  const helpPage = await helppromise;
  //verify title in help page
  const expected = "Google Account Help";
  const actual = await helpPage.title();
  if (actual.includes(expected)) {
    console.log("Title is matching:" + expected + " " + actual);
  } else {
    console.log("Title is Not matching:" + expected + " " + actual);
  } //Title is matching:Google Account Help Google Account Help
  await page.waitForTimeout(3000);
  helpPage.close();
  //handle privacy
  const privacyPromise = page.waitForEvent("popup");
  //click privacy link
  await page.locator("a[target='_blank']").nth(2).click();
  await page.waitForTimeout(2000);
  const privacyPage = await privacyPromise;
  //click on FAQ menu item
  await privacyPage.locator("a.MyGDhe").nth(3).click();
  await page.waitForTimeout(2000);
  await page.waitForLoadState();
  console.log("Child Window title  is:" + (await privacyPage.title())); //Child Window title  is:Technologies – Privacy & Terms – Google
  await page.waitForTimeout(2000);
  privacyPage.close();
  //handle terms
  const termsPromise = page.waitForEvent("popup");
  //click on terms link
  await page.locator("a[target='_blank']").nth(3).click();
  await page.waitForTimeout(2000);
  const termsPage = await termsPromise;
  await page.waitForLoadState(); //waits for loading time

  console.log("Child Window title  is:" + (await termsPage.title())); //Child Window title  is:Google Terms of Service – Privacy & Terms – Google
  await page.waitForTimeout(4000);
  termsPage.close();
  //handle parent window
  await page.locator("input#identifierId").fill("shwetha.reddy0@gmail.com");
  await page.waitForTimeout(2000);
  page.close();
});
