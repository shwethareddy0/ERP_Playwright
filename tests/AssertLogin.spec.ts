import test, { expect } from "@playwright/test";

test("validate login test", async ({ page }) => {
  await page.goto("http://orangehrm.qedgetech.com/");
  await page.waitForTimeout(3000);
  //assert login panel is visible or not
  await expect(page.locator("div#logInPanelHeading")).toBeVisible();
  //enter user name
  await page.locator("input#txtUsername").fill("Admin", { force: true });
  //assert username text box with Expected value
  await expect(page.locator("input#txtUsername")).toHaveValue("Admin");
  //enter password
  await page.locator("input#txtPassword").fill("Qedge123!@#");
  //assert password text box with Expected value
  await expect(page.locator("input#txtPassword")).toHaveValue("Qedge123!@#");
  //click login button
  await page.locator("input#btnLogin").click();
  await page.waitForTimeout(3000);
  //assert successful login - Dashboard
  await expect(page.locator("div h1")).toContainText("Dashboard");
  //verify the url after the login
});
