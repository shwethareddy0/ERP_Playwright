import test from "@playwright/test";

test("Counting items in Multi Listbox", async ({ page }) => {
  await page.goto(
    "file:///Users/swethapothuganti/Desktop/QEdge-PlayWright(TS:JS)%20Course/MultiListboxHtmlpage.html",
  );
  const multilistbox = page.locator("select[name='multiSelection']");
  //get all options from listbox
  const alloptions = multilistbox.locator("option");
  const alloptionstexts = await alloptions.allInnerTexts();
  console.log("No of options : " + alloptionstexts.length);
  for (const element of alloptionstexts) {
    console.log(element);
  }
});
