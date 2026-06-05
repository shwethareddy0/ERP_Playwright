import test, { expect } from "@playwright/test";

test("Handling Confirm", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  await page.waitForTimeout(3000);
  //create dialog listener
  page.on("dialog", async (dialog) => {
    //capture type of alert
    console.log("Alert type:" + dialog.type()); //Alert type:confirm
    //capture alert text
    console.log("Alert message:" + dialog.message()); //Alert message:I am a JS Confirm
    await page.waitForTimeout(3000);
    dialog.dismiss();
  });
  await page.waitForTimeout(3000);
  await page.getByText("Click for JS Confirm", { exact: true }).click();
  const webtext = await page.getByText("You clicked: Cancel").textContent();
  console.log(webtext); //You clicked: Cancel
  //assert You clicked: Cancel is visible
  expect(webtext).toBe("You clicked: Cancel");
  await page.waitForTimeout(3000);
});
