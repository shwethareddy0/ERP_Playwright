//navigate to url
//get all links which are stored in <a> html tag using locatoer method
//print number of links

import test from "@playwright/test";

test("Counting links", async ({ page }) => {
  await page.goto("https://google.com");
  await page.waitForTimeout(3000);
  //get all links with locator method
  const allLinks = page.locator("a");
  //count all links
  const linksCount = await allLinks.count();
  console.log(`Number of Anchor links are ${linksCount}`);
  //iterate all links
  for (let i = 0; i < linksCount; i++) {
    //capture each <a> link text
    const linkText = await allLinks.nth(i).textContent();
    console.log(`Link name:: ${linkText}`);
    //capture each link url
    const linkUrl = await allLinks.nth(i).getAttribute("href");
    console.log(`Link Url:: ${linkUrl}`);
  }
});

//using the for-of loop
test("no of links counting", async ({ page }) => {
  await page.goto("https://naukri.com");
  await page.waitForTimeout(3000);
  //get all links with locator method
  const all_links = page.locator("a");
  const links_count = await all_links.all(); // Locator.all(): this returns an array of locators, pointing to their respective elements.
  console.log("No of links::" + (await links_count).length);
  //for of loop
  for (const element of links_count) {
    //links_count is holding the collection
    console.log(await element.innerText());
    console.log(await element.getAttribute("href"));
  }
});

test("Capture the labels", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/register");
  await page.waitForTimeout(3000);
  //capture all label names from the register web page
  const labelNames = await page
    .locator("#registerForm div label")
    .allTextContents();
  // allTextContents() Returns an array of node.textContent values for all matching nodes.
  console.log(labelNames);
  //['First Name','Last Name', 'Phone number', 'Country','Email address *','Password *','I agree with the terms and conditions']
});
