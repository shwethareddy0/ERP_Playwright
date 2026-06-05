# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Calendar.spec.ts >> Handling Calendar
- Location: tests/Calendar.spec.ts:3:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('#sixth_date_picker')
Expected: "08/10/2000"
Received: "06/10/2026"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for locator('#sixth_date_picker')
    14 × locator resolved to <input type="text" class="hasDatepicker" id="sixth_date_picker"/>
       - unexpected value "06/10/2026"

```

```yaml
- textbox: 06/10/2026
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling Calendar", async ({ page }) => {
  4  |   const day = "10";
  5  |   const month = "August";
  6  |   const year = "2000";
  7  |   await page.goto("https://www.hyrtutorials.com/p/calendar-practice.html");
  8  |   // await page.waitForTimeout(40000);
  9  |   await page.locator("img.ui-datepicker-trigger").click();
  10 |   const calMonth = page.locator(".ui-datepicker-month");
  11 |   const calYear = page.locator(".ui-datepicker-year");
  12 |   while (
  13 |     (await calYear.textContent()) == year &&
  14 |     (await calMonth.textContent()) == month
  15 |   ) {
  16 |     await page.locator("//span[text()='Prev']").click();
  17 |   }
  18 |   await page.getByText(day, { exact: true }).last().click();
  19 |   await page.waitForTimeout(2000);
> 20 |   await expect(page.locator("#sixth_date_picker")).toHaveValue("08/10/2000");
     |                                                    ^ Error: expect(locator).toHaveValue(expected) failed
  21 |   await page.waitForTimeout(5000);
  22 |   const dateValue = await page.locator("#sixth_date_picker").inputValue();
  23 |   console.log(dateValue);
  24 | });
  25 | 
```