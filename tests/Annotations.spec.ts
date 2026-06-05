import test, { expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://orangehrm.qedgetech.com/");
  console.log("Running in beforeEach");
});
test.describe("Group of test cases", () => {
  test("Login with valid data", async ({ page }) => {
    await page.locator("#txtUsername").fill("Admin");
    await page.locator("#txtPassword").fill("Qedge123!@#");
    await page.locator("#btnLogin").click();
    await expect(page).toHaveURL(/dashboard/);
    console.log("Executiong Login with valid data");
  });
  test("Login with invalid data", async ({ page }) => {
    await page.locator("#txtUsername").fill("Admin34");
    await page.locator("#txtPassword").fill("Qedge123!@#");
    await page.locator("#btnLogin").click();
    //capture error message
    const errorMessage = await page.locator("#spanMessage").textContent();
    console.log(errorMessage);
    console.log("Executiong Login with invalid data");
  });
});
test.afterEach(async ({ page }) => {
  page.close();
  console.log("Running in afterEach");
});
