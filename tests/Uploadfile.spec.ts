import test, { expect } from "@playwright/test";
import path from "path";

//Upload single file
test("Upload file", async ({ page }) => {
  //store file into a variable
  let filePath = path.join(__dirname, "../TestData/File upload.txt");
  await page.goto("https://qa-practice.netlify.app/file-upload");
  await page.waitForTimeout(2000);
  //upload a file
  await page.locator("#file_upload").setInputFiles(filePath);
  await page.waitForTimeout(2000);
  await page.locator("button[type='submit']").click();
  //assert the response text
  await expect
    .soft(page.locator("div#file_upload_response"))
    .toContainText("uploaded");
  const message = await page.locator("div#file_upload_response").textContent();
  console.log(message); //You have successfully uploaded "File upload.txt"
  await page.waitForTimeout(4000);
});

//Upload multiple files
//try on orange hrm
test("Upload Multiple files", async ({ page }) => {
  //store files in to variables
  let filePath1 = path.join(__dirname, "../TestData/Duplicate email.gif");
  let filePath2 = path.join(__dirname, "../TestData/File upload.txt");
  let filePath3 = path.join(
    __dirname,
    "../TestData/Mike_Williams_Java_Developer_Resume.docx",
  );
  await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
  await page.waitForTimeout(3000);
  await page
    .locator("#filesToUpload")
    .setInputFiles([filePath1, filePath2, filePath3]);
  //assert the response text
  await expect
    .soft(page.getByText("Files You Selected:"))
    .toContainText("Files You Selected");

  let fileNames = await page.locator("ul#fileList li").allTextContents();
  console.log(fileNames); //[ 'Duplicate email.gif', 'File upload.txt', 'Mike_Williams_Java_Developer_Resume.docx' ]
  await page.waitForTimeout(4000);
});
