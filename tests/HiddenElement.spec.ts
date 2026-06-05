import test, { expect } from "@playwright/test";

test("Handling Hidden Element", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/show-hide-element");
  await page.waitForTimeout(2000);
  //assert element not to be hidden
  await expect.soft(page.locator("#hiddenText")).not.toBeHidden();
  await page.waitForTimeout(2000);
  //click hide button to be hidden(text)
  await page.locator("#showHideBtn").click();
  await page.waitForTimeout(2000);
  //assert element to be hidden
  await expect(page.locator("#hiddenText")).toBeHidden();
  await page.waitForTimeout(2000);
});
