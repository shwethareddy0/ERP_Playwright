import test, { expect } from "@playwright/test";

//Script to handle iframe
test("Handling iframe", async ({ page }) => {
  await page.goto("https://jqueryui.com/droppable/");
  await page.waitForTimeout(3000);
  //store iframe into one reference
  const frameElement = page.frameLocator("iframe.demo-frame");
  const source = frameElement.locator("#draggable");
  const target = frameElement.locator("#droppable");
  await source.dragTo(target);
  //assert the text
  await expect.soft(target).toContainText("Dropped!");
  await page.waitForTimeout(3000);
  //click button - perform action inside Default HTML main page
  await page.getByText("Button").last().click();
  await page.waitForTimeout(3000);
});

//Script to get collection of checkboxes inside iframe
test("Check Box collections", async ({ page }) => {
  await page.goto("https://jqueryui.com/checkboxradio/");
  await page.waitForTimeout(5000);
  //store iframe into one reference
  const frameElement1 = page.frameLocator("iframe.demo-frame");
  //count the collection - store all the checkboxes
  const all_checkboxes = frameElement1.locator(
    '[class="ui-checkboxradio-label ui-corner-all ui-button ui-widget"]',
  );
  const count_checkboxes = await all_checkboxes.count();
  console.log(`No of checkboxes:${count_checkboxes}`); //No of checkboxes:8
  for (let i = 0; i < count_checkboxes; i++) {
    const eachCheckbox = all_checkboxes.nth(i);
    const status = await eachCheckbox.isChecked();
    console.log((await eachCheckbox.textContent()) + " " + status);
  }
});
