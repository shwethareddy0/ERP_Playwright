//navigate url
//print title along with length
//print url along with length

import test from "@playwright/test";
import console from "node:console";

test("PageTitle And Url", async function ({ page }) {
  //navigate to url
  await page.goto("http://tatacliq.com", { waitUntil: "load" });
  //print page title
  const strTitle = await page.title();
  console.log(strTitle);
  console.log(strTitle.length);
  const strUrl = await page.url();
  console.log(strUrl);
  console.log(strUrl.length);
});
