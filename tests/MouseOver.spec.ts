import test, { expect } from "@playwright/test";

test("handling Mouse over", async ({ page }) => {
  await page.goto("https://www.spicejet.com/");
  await page.waitForTimeout(3000);
  //mouse hover to Add-ons
  await page.getByText("Add-ons", { exact: true }).hover();
  await page.waitForTimeout(3000);
  //verify the Extra seat text
  await expect(page.getByTestId("test-id-Extra Seat")).toBeVisible({
    visible: true,
  });
  await page.waitForTimeout(3000);
});

test("Multiple actions", async ({ page }) => {
  await page.goto("https://www.ebay.com/");
  await page.waitForTimeout(4000);
  //Mouse hover to Elcectronics
  await page.getByText("#vl-flyout-nav > ul > li:nth-child(4) > a").hover();
  await page.waitForTimeout(3000);
  await page.getByText("Cameras and photo").first().click();
  console.log(await page.title());
  await page.waitForTimeout(3000);
  //click back button in browser
  await page.goBack(); // go to previous page - navigation method
  await page.waitForTimeout(3000);
  await page.getByText("#vl-flyout-nav > ul > li:nth-child(8) > a").hover();
  await page.getByText("LEGO", { exact: true }).nth(1).click();
  console.log(await page.title());
  await page.waitForTimeout(3000);
  await page.goBack();
});
