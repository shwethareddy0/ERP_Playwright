import test from "@playwright/test";

test("handling Right Click", async ({ page }) => {
  await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
  await page.waitForTimeout(3000);
  const rightClickElement = page.getByText("right click me");
  //mouse hover to it
  await rightClickElement.hover();
  //right click on it
  await rightClickElement.click({ button: "right" });
  await page.waitForTimeout(3000);
  page.on("dialog", async (dialog) => {
    console.log("Alert Type :" + dialog.type()); //Alert Type :alert
    console.log("Alert message:" + dialog.message()); //Alert message:clicked: quit
    await page.waitForTimeout(3000);
    dialog.accept();
  });
  await page.getByText("Quit").last().click();
});
