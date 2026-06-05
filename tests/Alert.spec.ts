import test from "@playwright/test";

test("handling Alert", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  await page.waitForTimeout(3000);
  //create a dialog listener
  page.on("dialog", async (dialog) => {
    //return type of alert
    const alertType = dialog.type();
    console.log("Alert type is ::" + alertType);
    //return the alert message
    const alertMsg = dialog.message();
    console.log("Alert message is ::" + alertMsg);
    await page.waitForTimeout(3000);
    //click ok button
    dialog.accept();
  });
  await page.waitForTimeout(3000);
  await page.getByText("Click for JS Alert").click(); // this way Playwright auto dismiss the dialog window
  await page.waitForTimeout(3000);
  //capture text
  const webText = await page.locator("#result").textContent();
  console.log("Result:" + webText);
  await page.waitForTimeout(3000);
});
