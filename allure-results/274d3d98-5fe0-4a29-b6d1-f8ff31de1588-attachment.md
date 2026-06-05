# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CheckboxHandle.spec.ts >> Counting checkboxes
- Location: tests/CheckboxHandle.spec.ts:35:5

# Error details

```
Error: locator.isChecked: Error: Not a checkbox or radio button
Call log:
  - waiting for locator('div.form-check').first()

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading "QA Practice" [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: /auth_ecommerce
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: /bugs-form
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: /graphql-testing
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: /api-testing
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: /products_list
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: /fetch-api
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: /visual
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Btn actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Tables" [ref=e31] [cursor=pointer]:
          - /url: "#tables"
      - listitem [ref=e32]:
        - link "Dropdowns" [ref=e33] [cursor=pointer]:
          - /url: /dropdowns
      - listitem [ref=e34]:
        - link "Iframes" [ref=e35] [cursor=pointer]:
          - /url: /iframe
      - listitem [ref=e36]:
        - link "Alerts" [ref=e37] [cursor=pointer]:
          - /url: /alerts
      - listitem [ref=e38]:
        - link "File Upload" [ref=e39] [cursor=pointer]:
          - /url: /file-upload
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: /loader
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: /pagination
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: /
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: /contact-us
    - heading "Checkboxes" [level=2] [ref=e66]
    - generic [ref=e68]:
      - generic [ref=e69]:
        - checkbox [ref=e70]
        - generic [ref=e71]: Check me out - 1
      - generic [ref=e72]:
        - checkbox [ref=e73]
        - generic [ref=e74]: Check me out - 2
      - generic [ref=e75]:
        - checkbox [ref=e76]
        - generic [ref=e77]: Check me out - 3
      - button "Reset" [ref=e78] [cursor=pointer]
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling checkbox", async ({ page }) => {
  4  |   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
  5  |   await page.waitForTimeout(2000);
  6  |   //verify check is checked or unchecked
  7  |   const checkbox_status: boolean = await page
  8  |     .locator("input#remember")
  9  |     .isChecked();
  10 |   console.log(checkbox_status); //true
  11 |   //assert check checked or not
  12 |   await expect
  13 |     .soft(page.locator("input#remember"))
  14 |     .toBeChecked({ checked: true });
  15 |   //uncheck check
  16 |   await page.locator("input#remember").uncheck();
  17 |   await page.waitForTimeout(2000);
  18 |   //assert checkbox not be checked
  19 |   await expect.soft(page.locator("input#remember")).not.toBeChecked();
  20 |   //await expect(page.locator('input#remember')).toBeChecked({checked:false})
  21 |   await page.waitForTimeout(2000);
  22 | });
  23 | 
  24 | test("Check Radio button", async ({ page }) => {
  25 |   await page.goto("https://qa-automation-practice.netlify.app/radiobuttons");
  26 |   await page.waitForTimeout(2000);
  27 |   //store radio button
  28 |   const radiobutton = page.locator("#radio-button3").first();
  29 |   //verify radio button true or false
  30 |   const radio_status = await radiobutton.isChecked();
  31 |   console.log(radio_status); //true
  32 |   await expect.soft(radiobutton).toBeChecked({ checked: true });
  33 | });
  34 | 
  35 | test("Counting checkboxes", async ({ page }) => {
  36 |   await page.goto("https://qa-automation-practice.netlify.app/checkboxes");
  37 |   await page.waitForTimeout(2000);
  38 |   const allcheckbox = page.locator("div.form-check");
  39 |   //count no of checkboxes
  40 |   const countcheck = await allcheckbox.count();
  41 |   console.log("No of checkboxes are::" + countcheck); //No of checkboxes are::3
  42 |   for (let i = 0; i < countcheck; i++) {
  43 |     const checkbox_name = await allcheckbox.nth(i);
> 44 |     const status = await checkbox_name.isChecked();
     |                                        ^ Error: locator.isChecked: Error: Not a checkbox or radio button
  45 |     const allchectext = await allcheckbox.innerText();
  46 |     console.log(allchectext + "    " + status);
  47 |   }
  48 |   await page.waitForTimeout(2000);
  49 | });
  50 | 
```