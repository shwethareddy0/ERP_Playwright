import test, { chromium } from "@playwright/test";
//precondition
test.beforeAll(async ({ browser }) => {
  // browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("http://orangehrm.qedgetech.com");
  await page.locator("#txtUsername").fill("Admin");
  await page.locator("#txtPassword").fill("Qedge123!@#");
  await page.locator("#btnLogin").click();
  console.log("Running in BeforeAll");
});

test("Admin Test", async ({ page }) => {
  await page.locator("#menu_admin_viewAdminModule").click();
  console.log("Executing Admin Test");
});

test("PIM Test", async ({ page }) => {
  await page.locator("#menu_pim_viewPimModule").click();
  console.log("Executing PIM Test");
});
test("Leave Test", async ({ page }) => {
  await page.locator("#menu_leave_viewLeaveModule").click();
  console.log("Executing Leave Test");
});
//postcondition
test.afterEach(async ({ browser }) => {
  browser.close();
  console.log("Running in AfterAll");
});

//did not work - not to worry about it much - may be later
