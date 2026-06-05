import test from "@playwright/test";

//store login data into object array
const loginData = [
  { user: "Admin", pass: "Qedge123!@#" },
  { user: "Annie", pass: "Qedge123!@#" },
  { user: "Admin", pass: "Qedge" },
  { user: "", pass: "Qedge123!@#" },
  { user: "Admin", pass: "" },
  { user: "Admin", pass: "Qedge123!@#" },
];
//iterate login data
// Use (date,index) to track which row we are on

loginData.forEach((data, i) => {
  test(`[${i}] Test case ${data.user}: Login with user ${data.pass}`, async ({
    page,
  }) => {
    await page.goto("http://orangehrm.qedgetech.com/");
    await page.waitForTimeout(3000);

    // locate and fill user Name
    const userName = page.locator("input#txtUsername");
    await userName.fill(data.user);

    //capture user name
    const userNameEntered = await userName.inputValue();
    console.log(`Username: ${userNameEntered}`);

    //// locate and fill password
    const passWord = page.locator("input#txtPassword");
    await passWord.fill(data.pass);

    //capture password
    const passWordEntered = await passWord.inputValue();
    console.log(`Password: ${passWordEntered}`);

    // click login
    await page.locator("input#btnLogin").click();
    await page.waitForTimeout(3000);

    //capture expected url - dashboard
    if (page.url().includes("dashboard")) {
      console.log("Status : Pass");
    } else {
      //capture error message
      const errorMsg = await page.locator("span#spanMessage").innerText();
      console.log(`Status : Fail - ${errorMsg}`);
    }
  });
});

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
