import test, { expect } from "@playwright/test";

test("Handling Listbox", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/dropdowns");
  await page.waitForTimeout(3000);

  //select option in listbox with default values - default values is label(value/text)
  await page.locator("select#dropdown-menu").selectOption("India");
  await page.waitForTimeout(3000);

  //select option using value
  await page.locator("select#dropdown-menu").selectOption({ value: "Japan" });
  await expect(page.locator("select#dropdown-menu")).toHaveValue("Japan");
  await page.waitForTimeout(3000);

  //select option using label
  await page.locator("select#dropdown-menu").selectOption({ label: "Uganda" });
  await page.waitForTimeout(3000);

  //select option using Index starts from 0,1,2,3....
  await page.locator("select#dropdown-menu").selectOption({ index: 70 }); //71st postion
  await page.waitForTimeout(3000);
});

test("Handling Listbox1", async ({ page }) => {
  await page.goto("https://www.ebay.com/");
  await page.waitForTimeout(3000);
  await page.locator("select#gh-cat").selectOption("eBay Motors"); //select option in listbox with default value which is label(value/text)
  await page.waitForTimeout(3000);
  await page
    .locator("select#gh-cat")
    .selectOption({ label: "Video Games & Consoles" }); //label
  await page.waitForTimeout(3000);
  await page.locator("select#gh-cat").selectOption({ value: "281" }); //value
  await page.waitForTimeout(3000);
  await page.locator("select#gh-cat").selectOption({ index: 20 }); //index - Home & Garden
  const option = await page.locator("select#gh-cat").inputValue();
  console.log(option); //returns the value of Home & Garden - 11700
  await page.waitForTimeout(3000);
});

//also added in MultiData.spec.ts
test("Handling MultiListbox", async ({ page }) => {
  await page.goto(
    "file:///Users/swethapothuganti/Desktop/QEdge-PlayWright(TS:JS)%20Course/MultiListboxHtmlpage.html",
  );
  await page.waitForTimeout(3000);
  //select options using label
  await page
    .locator("[name='multiSelection']")
    .selectOption([{ label: "brown" }, { label: "silver" }]);
  await page.waitForTimeout(3000);
  //select options using value
  await page
    .locator("[name='multiSelection']")
    .selectOption([{ value: "blue" }, { value: "white" }]);
  await page.waitForTimeout(3000);
  //select options using index
  await page
    .locator("[name='multiSelection']")
    .selectOption([{ index: 3 }, { index: 5 }, { index: 6 }]);
  await page.waitForTimeout(3000);
  //select options using values(default)
  await page
    .locator("[name='multiSelection']")
    .selectOption(["black", "golden", "Red"]);
  await page.waitForTimeout(3000);
});
