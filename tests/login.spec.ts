import test, { expect } from "@playwright/test";
//test.describe.configure({ timeout: 60000 }); overrides 3o secs at file level

test("Login test", async ({ page }) => {
  //navigate to url
  await page.goto("http://orangehrm.qedgetech.com/");
  //suspend tool for 2 sec hard time
  await page.waitForTimeout(2000);
  //enter username
  await page.locator("#txtUsername").first().fill("Admin", { force: true });
  //enter password
  await page
    .locator("#txtPassword")
    .first()
    .fill("Qedge123!@#", { force: true });
  //click login
  await page.locator(".button").click({ clickCount: 1 });
});

//getBy locators

test("Register Test", async ({ page }) => {
  await page.goto("https://flights.qedgetech.com/");
  await page.waitForTimeout(2000);
  //assert login text is visible
  await expect(page.getByText("Login").nth(8)).toBeVisible({ timeout: 10000 }); //toBeVisible with options(timeout)
  await page.getByText("Register", { exact: true }).click();
  await page
    .getByRole("textbox", { name: "Name", exact: true })
    .fill("Tester123");
  // await page.getByPlaceholder("Contact Number").fill("7364364667", { timeout: 50000 }); //over rides 30 secs at step level
  await page.getByPlaceholder("Contact Number").fill("7364364667");
  await page.getByPlaceholder("Email").fill("test23123@gmail.com");
  await page.getByPlaceholder("Password").fill("abc@123");
  await page.getByRole("combobox").selectOption("Male");
  await page.waitForTimeout(2000);
  await page.getByPlaceholder("Date of Birth in DD-MM-YYYY").fill("20-12-1988");
  await page
    .getByLabel(
      "By Clicking Register button you agree to the QEdge privacy policy",
    )
    .click();
  await page.getByRole("button", { name: "Register" }).click();
  await page.waitForTimeout(2000);
});
