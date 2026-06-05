# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: BrowserAndPageFixture.spec.ts >> Page Fixture
- Location: tests/BrowserAndPageFixture.spec.ts:9:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to " ", waiting until "load"

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test("Browser Fixture", async ({ browser }) => {
  4  |   const context = await browser.newContext();
  5  |   const page = await context.newPage();
  6  |   await page.goto("");
  7  | });
  8  | 
  9  | test("Page Fixture", async ({ page }) => {
> 10 |   await page.goto(" ");
     |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  11 | });
  12 | 
```