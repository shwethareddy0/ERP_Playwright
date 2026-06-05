import test, { expect } from "@playwright/test";

test("Handling Calendar", async ({ page }) => {
  const day = "10";
  const month = "August";
  const year = "2023";
  await page.goto("https://www.hyrtutorials.com/p/calendar-practice.html");
  await page.waitForTimeout(2000);
  await page.locator("img.ui-datepicker-trigger").click();
  const calMonth = page.locator(".ui-datepicker-month");
  const calYear = page.locator(".ui-datepicker-year");
  //Past/Previous dates selection
  while (
    (await calYear.textContent()) != year ||
    (await calMonth.textContent()) != month
  ) {
    await page.locator("//span[text()='Prev']").click();
  }
  //For future dates use the below while loop
  // while(!((await calYear.textContent()==year)&&(await calMonth.textContent()==month)){
  // await page.getByText("Next").click()
  // })
  await page.getByText(day, { exact: true }).last().click();
  await page.waitForTimeout(2000);
  await expect(page.locator("#sixth_date_picker")).toHaveValue("08/10/2023");
  await page.waitForTimeout(5000);
  const dateValue = await page.locator("#sixth_date_picker").inputValue();
  console.log(dateValue);
});
