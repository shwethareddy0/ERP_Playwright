import test from "@playwright/test";

test.beforeAll(async () => {
  console.log("Running in beforeAll");
});
test.afterAll(async () => {
  console.log("Running in afterAll");
});
test.beforeEach(async () => {
  console.log("Running in beforeEach");
});
test.afterEach(async () => {
  console.log("Running in afterEach");
});

test("Login test", async () => {
  console.log("Executing Login Test");
});
test("Compose Mail", async () => {
  console.log("Executing Compose Mail Test");
});
test("Forward Mail", async () => {
  console.log("Executing Forward Mail Test");
});
