# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Register Test
- Location: tests/login.spec.ts:22:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Login').nth(8)
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText('Login').nth(8)

```

```yaml
- link "Flight Reservation":
  - /url: https://flights.qedgetech.com/
  - img "Flight Reservation"
- paragraph: Login
- textbox "Email ID"
- text: ✉
- textbox "Password"
- text:  New Customer?
- link "Register":
  - /url: https://flights.qedgetech.com/register.html
- text: today.
- button "Sign In"
- link "I forgot my password":
  - /url: https://flights.qedgetech.com/forgot_password.html
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | //test.describe.configure({ timeout: 60000 }); overrides 3o secs at file level
  3  | 
  4  | test("Login test", async ({ page }) => {
  5  |   //navigate to url
  6  |   await page.goto("http://orangehrm.qedgetech.com/");
  7  |   //suspend tool for 2 sec hard time
  8  |   await page.waitForTimeout(2000);
  9  |   //enter username
  10 |   await page.locator("#txtUsername").first().fill("Admin", { force: true });
  11 |   //enter password
  12 |   await page
  13 |     .locator("#txtPassword")
  14 |     .first()
  15 |     .fill("Qedge123!@#", { force: true });
  16 |   //click login
  17 |   await page.locator(".button").click({ clickCount: 1 });
  18 | });
  19 | 
  20 | //getBy locators
  21 | 
  22 | test("Register Test", async ({ page }) => {
  23 |   await page.goto("https://flights.qedgetech.com/");
  24 |   await page.waitForTimeout(2000);
  25 |   //assert login text is visible
> 26 |   await expect(page.getByText("Login").nth(8)).toBeVisible({ timeout: 10000 }); //toBeVisible with options(timeout)
     |                                                ^ Error: expect(locator).toBeVisible() failed
  27 |   await page.getByText("Register", { exact: true }).click();
  28 |   await page
  29 |     .getByRole("textbox", { name: "Name", exact: true })
  30 |     .fill("Tester123");
  31 |   // await page.getByPlaceholder("Contact Number").fill("7364364667", { timeout: 50000 }); //over rides 30 secs at step level
  32 |   await page.getByPlaceholder("Contact Number").fill("7364364667");
  33 |   await page.getByPlaceholder("Email").fill("test23123@gmail.com");
  34 |   await page.getByPlaceholder("Password").fill("abc@123");
  35 |   await page.getByRole("combobox").selectOption("Male");
  36 |   await page.waitForTimeout(2000);
  37 |   await page.getByPlaceholder("Date of Birth in DD-MM-YYYY").fill("20-12-1988");
  38 |   await page
  39 |     .getByLabel(
  40 |       "By Clicking Register button you agree to the QEdge privacy policy",
  41 |     )
  42 |     .click();
  43 |   await page.getByRole("button", { name: "Register" }).click();
  44 |   await page.waitForTimeout(2000);
  45 | });
  46 | 
```