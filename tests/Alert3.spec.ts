import test, { expect } from "@playwright/test";

test("handling prompt", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  await page.waitForTimeout(3000);
  page.on("dialog", async (dialog) => {
    //capture alert type
    console.log("Alert type:" + dialog.type()); //Alert type:prompt
    console.log("Alert message:" + dialog.message()); //Alert message:I am a JS prompt
    //Enter text in textbox in dialog box - optional
    dialog.accept("Priya"); //it works for input value and click ok button in dialog window
    // dialog.accept();// clicks ok button here
  });

  await page.getByText("Click for JS Prompt", { exact: true }).click();
  await page.waitForTimeout(3000);
  const webtext = await page.locator("#result").textContent(); //You entered: Priya
  console.log(webtext);
  expect(webtext).toContain("You entered:"); //toContain():checks the substring in webtext (You entered:)
  await page.waitForTimeout(3000);
});
