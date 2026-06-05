# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Calendar.spec.ts >> Handling Calendar
- Location: tests/Calendar.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.hyrtutorials.com/p/calendar-practice.html", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic:
        - generic:
          - list:
            - listitem [ref=e6]:
              - link "" [ref=e7] [cursor=pointer]:
                - /url: https://www.facebook.com/HYRTutorials/
            - listitem [ref=e8]:
              - link "" [ref=e9] [cursor=pointer]:
                - /url: https://twitter.com/hyrtutorials
            - listitem [ref=e10]:
              - link "" [ref=e11] [cursor=pointer]:
                - /url: https://github.com/YadaGiriReddy/
            - listitem [ref=e12]:
              - link "" [ref=e13] [cursor=pointer]:
                - /url: https://www.instagram.com/hyrtutorials/
            - listitem [ref=e14]:
              - link "" [ref=e15] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/hyrtutorials/
            - listitem [ref=e16]:
              - link "" [ref=e17] [cursor=pointer]:
                - /url: https://www.youtube.com/hyrtutorials
    - list [ref=e23]:
      - listitem [ref=e24]:
        - generic [ref=e25]: 
        - text: Jun 1, 2026
      - listitem [ref=e26]:
        - link "Home" [ref=e27] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com
      - listitem [ref=e28]:
        - link "Contact" [ref=e29] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com/p/contactus.html
  - generic [ref=e31]:
    - link "H Y R Tutorials" [ref=e36] [cursor=pointer]:
      - /url: https://www.hyrtutorials.com/
      - img "H Y R Tutorials" [ref=e37]
    - insertion [ref=e42]:
      - iframe [ref=e44]:
        - generic [active] [ref=f3e1]:
          - link "Balloon Files Download DOWNLOAD" [ref=f3e6] [cursor=pointer]:
            - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CW1rCE3AeapbYMsqDmtUPwby22QrV5su8hwHVlcO70BX6vLaIoEgQASCYqMZwYMn25obIo_waoAHd1KyzQ8gBAagDAcgDywSqBJICT9AU3R2nkjQrhPygTP9WR9k5DI6qGQAcO_e7E3sQPWILfW-xV1AsefZ_7L8iXI-CrCgBfZUoFID4O5EtJMAWxlpPCxpnIs1bUmGctv4QiNRyJ6wS0iZgrGvmBc8n8Xb_XxuyP740NZPsW_pKKjse-IjbAETUJO8K-Jw2Wr65On18U3gJg2Yo_VhcknAoaH9JMixtUvAYY6DybB50d4XjmqHJKAUCOU4KGJY_fg3h0IR7VPlO_Q-dkIqnPztMspZg7jOPdnN7ge1q_TC_aYHJ8NFMW1YecfYPoNjQ-Jpr3xYBYc7du8IK9I2EmVv92ORz3j8B-RFKsbUEU_E3e0m7UrwthwQy6lWxsZ65zIBuyoFlbsAEn5Wg9dcFiAXNlOzwWIAH3Yz9kh6oB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOQEEi9_cE6WK_UqY3v55QDYAGxCezB6Pdc2mPAgAoBmAsByAsBqg0CVVPIDQHqDRMIprOqje_nlAMVyoGmBB1Bni2r8A0CiA4J2BMM0BUByhYCCgD4FgGAFwGyFxAYASoKOTg0MzY0NDk3MlAGuhcCOAGqGBcJAAAAAOhPCkESCjk4NDM2NDQ5NzIYAbIYCRICsV8YASIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI1q2qje_nlAMVyoGmBB1Bni2rEAEYASAAEgIKePD_BwE&num=1&cid=CAQSngIAEQoqgWZ5AqPZzQ3H8Mfru9_DKpce1_DEIHN05yS2HsC_arggzVhBCAorM5xPj6MZUC_Eiz3nYDu8zUKoydVQ0cw8vQYUH7dZ98EBtwaP1gFSx4s059WWJghBlQu2ktWOyDn2fMi4NtcVpCIbiLAlz-KXygr9gZArT6_UgAlK8HsMwJb3M_G-Itl-S-OTi1RvXEQRU4HV9i6pClDBec3eXteAZkV9zhFLm0OuaWhTHsTclfs7a2t9b3Odpv6I70gwa9wDt5zvNI3dHJnKh_VjaCnaWQoUJurZbFPIJaZp6Tf19uqRDOc7VwO2qCdo_0UcFDsPp2Jc7e6yTYYUHCOcbkVqlbef7MWWYstUev0y7bqSxOFmeF2cmFP5WcP9GAE&sig=AOD64_2tjVvr-poqYySYrshh1UWIxlOQeA&client=ca-pub-2190203024692607&rf=1&nb=2&adurl=https://www.balloonsfiles.com/wow/%3Fbetsdcjw%3Dopifszexpa%26cjwks%3D7386482195%26gad_source%3D5%26gad_campaignid%3D23858973261%26gclid%3DEAIaIQobChMI1q2qje_nlAMVyoGmBB1Bni2rEAEYASAAEgIKePD_BwE
            - generic [ref=f3e7]:
              - generic [ref=f3e10]:
                - generic "Balloon Files" [ref=f3e11]
                - generic "Balloon Files" [ref=f3e12]:
                  - generic [ref=f3e13]: Download
              - generic [ref=f3e16]:
                - generic:
                  - generic: DOWNLOAD
          - img [ref=f3e21] [cursor=pointer]
          - button [ref=f3e24] [cursor=pointer]:
            - img [ref=f3e25]
  - listitem [ref=e47]:
    - link " Home" [ref=e48] [cursor=pointer]:
      - /url: https://www.hyrtutorials.com/
      - generic [ref=e49]: 
      - text: Home
  - generic [ref=e51]:
    - generic [ref=e57]:
      - heading "Calendars Practice" [level=1] [ref=e60]
      - article [ref=e61]:
        - generic [ref=e62]:
          - generic [ref=e63]: This page is used for practicing calendars or date pickers in web automation. We have many types of calendar available in HTML and here i have listed few which are used most widely in any web application.
          - table [ref=e64]:
            - rowgroup [ref=e65]:
              - row "First Date" [ref=e66]:
                - cell "First Date" [ref=e67]
                - cell [ref=e68]:
                  - textbox [ref=e69]
              - row "Second Date" [ref=e70]:
                - cell "Second Date" [ref=e71]
                - cell [ref=e72]:
                  - textbox [ref=e73]
              - row "Third Date" [ref=e74]:
                - cell "Third Date" [ref=e75]
                - cell [ref=e76]:
                  - textbox [ref=e77]
              - row "Fourth Date" [ref=e78]:
                - cell "Fourth Date" [ref=e79]
                - cell [ref=e80]:
                  - textbox [ref=e81]
              - row "Fifth Date" [ref=e82]:
                - cell "Fifth Date" [ref=e83]
                - cell [ref=e84]:
                  - textbox [ref=e85]
              - row "Sixth Date" [ref=e86]:
                - cell "Sixth Date" [ref=e87]
                - cell [ref=e88]:
                  - textbox [ref=e89]
    - heading "Support My Work" [level=2] [ref=e94]
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling Calendar", async ({ page }) => {
  4  |   const day = "10";
  5  |   const month = "August";
  6  |   const year = "2025";
> 7  |   await page.goto("https://www.hyrtutorials.com/p/calendar-practice.html");
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  8  |   await page.waitForTimeout(60000);
  9  |   await page.locator("img.ui-datepicker-trigger").click();
  10 |   const calMonth = page.locator(".ui-datepicker-month");
  11 |   const calYear = page.locator(".ui-datepicker-year");
  12 |   while (
  13 |     (await calYear.textContent()) == year &&
  14 |     (await calMonth.textContent()) == month
  15 |   ) {
  16 |     await page.locator("//span[text()='Prev']").click();
  17 |   }
  18 |   await page.getByText(day, { exact: true }).last().click();
  19 |   await page.waitForTimeout(2000);
  20 |   await expect(page.locator("#sixth_date_picker")).toHaveValue("08/10/2025");
  21 |   // await page.waitForTimeout(5000);
  22 |   const dateValue = await page.locator("#sixth_date_picker").inputValue();
  23 |   console.log(dateValue);
  24 | });
  25 | 
```