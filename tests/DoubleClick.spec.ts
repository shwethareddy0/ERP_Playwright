import test, { expect } from "@playwright/test";

test("Double click element", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/double-click");
  await page.waitForTimeout(3000);
  await page.getByText("Double click me").dblclick();
  const message = await page
    .getByText("Congrats, you double clicked!")
    .innerText();
  console.log(message); //Congrats, you double clicked!
  await expect(page.getByText("Congrats, you double clicked!")).toContainText(
    "Congrats",
  );
});

test("Double click elemet and Alert", async function ({ page }) {
  await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
  await page.waitForTimeout(3000);
  page.on("dialog", async (dialog) => {
    console.log("Alert type:" + dialog.type()); //Alert type:alert
    console.log("Alert message:" + dialog.message()); //Alert message:You double clicked me.. Thank You..
    dialog.accept(); //click ok in alert window
  });
  await page.getByText("Double-Click Me To See Alert").click({ clickCount: 2 });
  await page.waitForTimeout(3000);
});
