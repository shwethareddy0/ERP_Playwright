import test from "@playwright/test";
//precondition
test.beforeEach(async ({ page }) => {
  await page.goto("http://orangehrm.qedgetech.com/");
  await page.locator("#txtUsername").fill("Admin");
  await page.locator("#txtPassword").fill("Qedge123!@#");
  await page.locator("#btnLogin").click();
  console.log("Running in BeforeEach");
});
test.only("Admin Test", async ({ page }) => {
  await page.locator("#menu_admin_viewAdminModule").click();
  console.log("Executing Admin Test");
});
test("PIM Test", async ({ page }) => {
  await page.locator("#menu_pim_viewPimModule").click();
  console.log("Executing PIM Test");
});
test.only("Leave Test", async ({ page }) => {
  await page.locator("#menu_leave_viewLeaveModule").click();
  console.log("Executing Leave Test");
});
//postcondition
test.afterEach(async ({ page }) => {
  page.close();
  console.log("Running in AfterEach");
});
