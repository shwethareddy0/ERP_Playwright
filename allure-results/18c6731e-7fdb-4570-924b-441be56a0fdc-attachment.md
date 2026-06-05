# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Annotations.spec.ts >> Group of test cases >> Login with invalid data
- Location: tests/Annotations.spec.ts:14:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/dashboard/"
Received: "http://orangehrm.qedgetech.com/symfony/web/index.php/auth/validateCredentials"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × unexpected value "http://orangehrm.qedgetech.com/symfony/web/index.php/auth/validateCredentials"

```

```yaml
- textbox
- img
- img
- text: LOGIN Panel
- textbox
- text: Username
- textbox
- text: Password
- button "LOGIN"
- text: Invalid credentials
- link "Forgot your password?":
  - /url: /symfony/web/index.php/auth/requestPasswordResetCode
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
- link "LinkedIn OrangeHRM group":
  - /url: http://www.linkedin.com/groups?home=&gid=891077
  - img "LinkedIn OrangeHRM group"
- link "OrangeHRM on Facebook":
  - /url: http://www.facebook.com/OrangeHRM
  - img "OrangeHRM on Facebook"
- link "OrangeHRM on twitter":
  - /url: http://twitter.com/orangehrm
  - img "OrangeHRM on twitter"
- link "OrangeHRM on youtube":
  - /url: http://www.youtube.com/orangehrm
  - img "OrangeHRM on youtube"
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | test.beforeEach(async ({ page }) => {
  3  |   await page.goto("http://orangehrm.qedgetech.com/");
  4  |   console.log("Running in beforeEach");
  5  | });
  6  | test.describe("Group of test cases", () => {
  7  |   test("Login with valid data", async ({ page }) => {
  8  |     await page.locator("#txtUsername").fill("Admin");
  9  |     await page.locator("#txtPassword").fill("Qedge123!@#");
  10 |     await page.locator("#btnLogin").click();
  11 |     await expect(page).toHaveURL("/dashboard/");
  12 |     console.log("Executiong Login with valid data");
  13 |   });
  14 |   test("Login with invalid data", async ({ page }) => {
  15 |     await page.locator("#txtUsername").fill("Admin34");
  16 |     await page.locator("#txtPassword").fill("Qedge123!@#");
  17 |     await page.locator("#btnLogin").click();
  18 |     //capture error message
  19 |     const errorMessage = page.locator("#spanMessage").textContent();
  20 |     console.log(errorMessage);
> 21 |     await expect(page).toHaveURL("/dashboard/");
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  22 |     console.log("Executiong Login with invalid data");
  23 |   });
  24 | });
  25 | test.afterEach(async ({ page }) => {
  26 |   page.close();
  27 |   console.log("Running in afterEach");
  28 | });
  29 | 
```