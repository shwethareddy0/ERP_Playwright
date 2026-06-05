import test, { expect } from "@playwright/test";

test("Scroll handling", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  await page.waitForTimeout(3000);
  await page.getByText("Facebook").last().scrollIntoViewIfNeeded();
  await expect(page.getByText("Facebook").last()).toBeVisible();
  const elementfb = page.getByText("Facebook").last().innerText();
  console.log(elementfb);

  await page.waitForTimeout(3000);
  await page.locator("#nav-xshop > ul > li:nth-child(3) > div > a")
    .scrollIntoViewIfNeeded;
  const elementsell = await page
    .locator("#nav-xshop > ul > li:nth-child(3) > div > a")
    .textContent();
  console.log(elementsell);
  await page.waitForTimeout(3000);
});
