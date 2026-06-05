import test from "@playwright/test";

test("Validate url protocol", async function ({ page }) {
  //navigate url
  await page.goto("http://tatacliq.com");
  //suspend tool for 5 sec hard time
  await page.waitForTimeout(5000);
  const Expected_Url = "https://";
  const Actual_Url = await page.url();
  if (Actual_Url.startsWith(Expected_Url)) {
    console.log(`Url is Secured ${Expected_Url} ${Actual_Url} Test Pass`);
  } else {
    console.log(`Url is not Secured ${Expected_Url} ${Actual_Url} Test Fail`);
  }
});
