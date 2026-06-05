import test from "@playwright/test";

test("Browser Fixture", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("");
});

test("Page Fixture", async ({ page }) => {
  await page.goto(" ");
});
