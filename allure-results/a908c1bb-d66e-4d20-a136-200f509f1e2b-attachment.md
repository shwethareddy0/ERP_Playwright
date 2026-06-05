# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Calendar.spec.ts >> Handling Calendar
- Location: tests/Calendar.spec.ts:3:5

# Error details

```
Test timeout of 50000ms exceeded.
```

```
Error: page.goto: Test timeout of 50000ms exceeded.
Call log:
  - navigating to "https://www.hyrtutorials.com/p/calendar-practice.html", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
      - link "HYR" [ref=e36] [cursor=pointer]:
        - /url: https://www.hyrtutorials.com/
        - img "HYR" [ref=e37]
      - insertion [ref=e42]:
        - iframe [ref=e44]:
          - generic [active] [ref=f3e1]:
            - link "foxbamboo.com View PDF DOWNLOAD" [ref=f3e6] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CpbIGbXAeavuqE_bEy9YP5fipsQytgKSchwHJ6emMyRXXrO-n_EcQASCYqMZwYMn25obIo_waoAHa3Yu2QsgBAagDAcgDywSqBKECT9DYENlvoenEVc2xlU-bbOEBbE6-wPBZ6fpJMhPp6Mt7ZFtTSNh12StKYiXkuULHs1l7Kk_jbl52DGurafzXlPm5_Ofk2hz6qmhmQJQ9yKWrBCRX2Ete3UJhZBjrQ5Hus034moQsrKsbTx3PCKDQiN4ORPX21bb8ns8NYgCcSg8lgMUwf4zlpj8nRSzkIAYwFXgk1VFkbx7XX3eTBx08S4VdxWYWHmyo7HyIEKCtewgQ-z5fpsizH_p8tXOWZDNS08TNBxSJ625CGER3RfqdntMhN-SNamiKeNO6PcQpUiHvr6TqeVHYKBgZ_t3xVgT8RS1tp1cn2vCBB0bD8D7oqVzgx94BBfOYLGaNs5-rAo1Co4qQcXyn2H1EAOPTpMTdjMAE7t3V488FiAX_9M2YWIAH2pXclR2oB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOQEEi9_cE6WPWr_7fv55QDYAGxCWAIZfkdcyVIgAoBmAsByAsBogwPKgoKCI7fsQKV4rECkAEBqg0CVVPIDQHqDRMI6ZqAuO_nlAMVduLSBB1lfCrG8A0CiA4J2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKOTg0MzY0NDk3MlAGuhcCOAGqGBcJAAAAANC2EkESCjk4NDM2NDQ5NzIYAbIYCRICsV8YASIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIu5WAuO_nlAMVduLSBB1lfCrGEAEYASAAEgJkJfD_BwE&num=1&cid=CAQSngIABaugfbgHN6P1wJ_2AoDG1CXPv8iajNN9h-19OYQiziZyoV_ei4TWmG7yf1VjF7CyP4f9prmb6w72DWZhfk0ZOE4aGC8LxnOFmL2tsLvX39RRYvLXy4BFXkkriBpE_-38huY4SYlK-GAVvGRZjdZW7HvjjLY0xt5tQ-BsFJPHWLvBx52YB3QW-T8udrXvxdyrKvYI5sdHYnCIGalJDCDhKU9oLdN6ymHB6Iz3yKt1xFYtuPewwHEcBpd58LMxqOYPF5xvgnQb1r-xqhaJ2LpdqnhIemV21s_LSVz1VwkeDyj8iAw62FKJU1XdFErq7bE_MvlbmT76e3UbqXs2vW7nymUH87UgwAANfOjM_sI-gEymiIhQuRUqie87frnsGAE&sig=AOD64_2Quhqp6exiB-6ucl4mXzrLTcFCoA&client=ca-pub-2190203024692607&rf=1&nb=2&adurl=https://foxbamboo.com/%3Fadgroup_id%3D193214115566%26placement_id%3Dwww.hyrtutorials.com%26gadp%3D1970028572%26creative_id%3D801140652447%26utm_source%3Dgoogle_b2b%26gad_source%3D5%26gad_campaignid%3D23673928319%26gclid%3DEAIaIQobChMIu5WAuO_nlAMVduLSBB1lfCrGEAEYASAAEgJkJfD_BwE
              - generic [ref=f3e7]:
                - generic [ref=f3e10]:
                  - generic "foxbamboo.com" [ref=f3e11]
                  - generic "foxbamboo.com" [ref=f3e12]: View PDF
                - generic [ref=f3e15]:
                  - generic:
                    - generic: DOWNLOAD
            - img [ref=f3e20] [cursor=pointer]
            - button [ref=f3e23] [cursor=pointer]:
              - img [ref=f3e24]
            - iframe
    - generic [ref=e46]:
      - listitem [ref=e47]:
        - link " Home" [ref=e48] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com/
          - generic [ref=e49]: 
          - text: Home
      - list [ref=e52]:
        - listitem [ref=e53]:
          - link "Tech News" [ref=e54] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/TechNews
        - listitem [ref=e55]:
          - link "Tutorials " [ref=e56] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/Tutorials
        - listitem [ref=e57]:
          - link "YouTube Courses " [ref=e58] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e59]:
          - link "Selenium Practice " [ref=e60] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e61]:
          - link "Contact" [ref=e62] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/p/contactus.html
    - generic [ref=e63]:
      - generic [ref=e70]:
        - heading "Calendars Practice" [level=1] [ref=e73]
        - article [ref=e74]:
          - generic [ref=e75]:
            - generic [ref=e76]: This page is used for practicing calendars or date pickers in web automation. We have many types of calendar available in HTML and here i have listed few which are used most widely in any web application.
            - table [ref=e77]:
              - rowgroup [ref=e78]:
                - row "First Date" [ref=e79]:
                  - cell "First Date" [ref=e80]
                  - cell [ref=e81]:
                    - textbox [ref=e82]
                - row "Second Date" [ref=e83]:
                  - cell "Second Date" [ref=e84]
                  - cell [ref=e85]:
                    - textbox [ref=e86]
                - row "Third Date" [ref=e87]:
                  - cell "Third Date" [ref=e88]
                  - cell [ref=e89]:
                    - textbox [ref=e90]
                - row "Fourth Date" [ref=e91]:
                  - cell "Fourth Date" [ref=e92]
                  - cell [ref=e93]:
                    - textbox [ref=e94]
                - row "Fifth Date" [ref=e95]:
                  - cell "Fifth Date" [ref=e96]
                  - cell [ref=e97]:
                    - textbox [ref=e98]
                - row "Sixth Date Calendar-icon" [ref=e99]:
                  - cell "Sixth Date" [ref=e100]
                  - cell "Calendar-icon" [ref=e101]:
                    - textbox [ref=e102]
                    - img "Calendar-icon" [ref=e103]
      - generic [ref=e106]:
        - generic [ref=e107]:
          - generic [ref=e108]:
            - heading "Support My Work" [level=2] [ref=e110]
            - link "Buy me a coffee" [ref=e113] [cursor=pointer]:
              - /url: https://buymeacoffee.com/yadagirireddy
              - img [ref=e114]
              - generic: Buy me a coffee
          - generic [ref=e129]:
            - heading "Subscribe to YouTube channels" [level=2] [ref=e131]
            - generic [ref=e132]:
              - iframe [ref=e134]:
                - generic [ref=f17e2]:
                  - link:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                    - img [ref=f17e6] [cursor=pointer]
                  - link "H Y R Tutorials" [ref=f17e7] [cursor=pointer]:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                  - generic [ref=f17e8]:
                    - button "YouTube" [ref=f17e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f17e11]
                    - button "74K" [ref=f17e12]
              - iframe [ref=e136]:
                - generic [ref=f18e2]:
                  - link:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                    - img [ref=f18e6] [cursor=pointer]
                  - link "H Y R Tutorials - Telugu" [ref=f18e7] [cursor=pointer]:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                  - generic [ref=f18e8]:
                    - button "YouTube" [ref=f18e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f18e11]
                    - button "152K" [ref=f18e12]
          - generic [ref=e137]:
            - heading "Telegram" [level=2] [ref=e139]
            - link "Join Telegram Channel" [ref=e141] [cursor=pointer]:
              - /url: https://xn--r1a.click/hyrtutorials
              - img [ref=e142]
              - text: Join Telegram Channel
          - heading "Facebook" [level=2] [ref=e147]
          - generic [ref=e148]:
            - heading "Twitter" [level=2] [ref=e150]
            - iframe [ref=e152]:
              - link "Follow @hyrtutorials" [ref=f26e4] [cursor=pointer]:
                - /url: https://x.com/intent/follow?original_referer=https%3A%2F%2Fwww.hyrtutorials.com%2F&ref_src=twsrc%5Etfw%7Ctwcamp%5Ebuttonembed%7Ctwterm%5Efollow%7Ctwgr%5Ehyrtutorials&region=follow_link&screen_name=hyrtutorials
                - generic [ref=f26e6]: Follow @hyrtutorials
        - generic [ref=e153]:
          - list [ref=e154]:
            - listitem [ref=e155]:
              - link "Popular" [ref=e156] [cursor=pointer]:
                - /url: "#tabside1"
            - listitem [ref=e157]:
              - link "Recent" [ref=e158] [cursor=pointer]:
                - /url: "#tabside2"
            - listitem [ref=e159]:
              - link "Comments" [ref=e160] [cursor=pointer]:
                - /url: "#tabside3"
          - list [ref=e164]:
            - listitem [ref=e165]:
              - generic [ref=e166]:
                - link "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e168] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
                  - img "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e169]
                - link "Perform Mouse Actions in Selenium WebDriver - Part 23" [ref=e171] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
            - listitem [ref=e172]:
              - generic [ref=e173]:
                - link "1" [ref=e175] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
                  - img "1" [ref=e176]
                - link "What is Java?" [ref=e178] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
            - listitem [ref=e179]:
              - generic [ref=e180]:
                - link "Arrays%20(Single-dimensional)%20in%20Java" [ref=e182] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
                  - img "Arrays%20(Single-dimensional)%20in%20Java" [ref=e183]
                - link "Arrays in Java" [ref=e185] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - listitem [ref=e186]:
              - generic [ref=e187]:
                - link "31" [ref=e189] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
                  - img "31" [ref=e190]
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e192] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - listitem [ref=e193]:
              - generic [ref=e194]:
                - link "Apache+maven" [ref=e196] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
                  - img "Apache+maven" [ref=e197]
                - link "Maven uninstallation on Microsoft Windows" [ref=e199] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
          - text:     
        - generic [ref=e200]:
          - generic [ref=e201]:
            - heading "Archive" [level=2] [ref=e203]
            - combobox [ref=e207]:
              - option "Archive" [selected]
              - option "April (4)"
              - option "March (10)"
              - option "February (10)"
              - option "January (13)"
              - option "December (5)"
              - option "October (5)"
              - option "September (2)"
              - option "June (21)"
              - option "May (10)"
              - option "April (1)"
              - option "March (25)"
              - option "February (3)"
              - option "January (1)"
              - option "July (6)"
              - option "June (10)"
              - option "May (5)"
              - option "April (7)"
              - option "March (2)"
              - option "December (1)"
              - option "November (3)"
              - option "October (8)"
              - option "September (4)"
              - option "August (2)"
              - option "July (2)"
              - option "May (7)"
              - option "April (4)"
              - option "March (2)"
              - option "January (1)"
              - option "November (1)"
              - option "October (4)"
              - option "September (5)"
              - option "July (13)"
              - option "June (13)"
              - option "April (8)"
              - option "March (10)"
              - option "February (16)"
              - option "January (1)"
              - option "September (1)"
              - option "August (5)"
          - generic [ref=e208]:
            - heading "Tags" [level=2] [ref=e210]
            - generic [ref=e211]:
              - link ".NET" [ref=e213] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
              - link "Apache POI" [ref=e215] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
              - link "AutomationTesting" [ref=e217] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
              - link "Eclipse" [ref=e219] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
              - link "Java" [ref=e221] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
              - link "Maven" [ref=e223] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
              - link "Selenium" [ref=e225] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
              - link "Shorts" [ref=e227] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
              - link "SQL" [ref=e229] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
              - link "TechNews" [ref=e231] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
              - link "Testing" [ref=e233] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
              - link "TestNG" [ref=e235] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
              - link "Tutorials" [ref=e237] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
              - link "Web Automation" [ref=e239] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
              - link "Windows Automation" [ref=e241] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e243]:
      - generic [ref=e246]:
        - heading "Recent Tutorials" [level=2] [ref=e248]
        - generic [ref=e250]:
          - generic [ref=e251]:
            - link [ref=e252] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - generic [ref=e254]:
              - heading "Arrays in Java" [level=3] [ref=e255]:
                - link "Arrays in Java" [ref=e256] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
              - text: Yada Giri ReddyApr 16, 2023
          - generic [ref=e257]:
            - link [ref=e258] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - generic [ref=e260]:
              - heading "Write a java program to print the English Alphabet in Upper case and Lower case" [level=3] [ref=e261]:
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e262] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
              - text: Yada Giri ReddyApr 08, 2023
          - generic [ref=e263]:
            - link [ref=e264] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
            - generic [ref=e266]:
              - heading "Write a java program to print the factors of a given number" [level=3] [ref=e267]:
                - link "Write a java program to print the factors of a given number" [ref=e268] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
              - text: Yada Giri ReddyApr 05, 2023
          - generic [ref=e269]:
            - link [ref=e270] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
            - generic [ref=e272]:
              - heading "Write a java program to print the factorial of a given number" [level=3] [ref=e273]:
                - link "Write a java program to print the factorial of a given number" [ref=e274] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
              - text: Yada Giri ReddyApr 02, 2023
          - generic [ref=e275]:
            - link [ref=e276] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
            - generic [ref=e278]:
              - heading "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [level=3] [ref=e279]:
                - link "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [ref=e280] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
              - text: Yada Giri ReddyMar 30, 2023
      - generic [ref=e282]:
        - generic [ref=e283]:
          - heading "Total Pageviews" [level=2] [ref=e285]
          - generic [ref=e288]:
            - strong [ref=e290]: "1"
            - strong [ref=e293]: "4"
            - strong [ref=e296]: "9"
            - strong [ref=e299]: "2"
            - strong [ref=e302]: "5"
            - strong [ref=e305]: "4"
            - strong [ref=e308]: "2"
            - strong [ref=e311]: "8"
        - generic [ref=e313]:
          - heading [level=2] [ref=e315]
          - list [ref=e317]:
            - listitem [ref=e318]:
              - link "How I Get Free Traffic from ChatGPT in 2025 (AIO vs SEO)" [ref=e320] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/12/how-i-get-free-traffic-from-chatgpt-in.html
              - text: "- 12/3/2025"
            - listitem [ref=e321]:
              - 'link "What is Blockchain: Everything You Need to Know (2025)" [ref=e323] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2025/11/what-is-blockchain-everything-you-need.html
              - text: "- 11/24/2025"
            - listitem [ref=e324]:
              - link "Top 10 AI Tools That Will Transform Your Content Creation in 2025" [ref=e326] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/01/top-10-ai-tools-that-will-transform.html
              - text: "- 1/2/2025"
            - listitem [ref=e327]:
              - 'link "LimeWire AI Studio Review 2023: Details, Pricing & Features" [ref=e329] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2023/12/limewire-ai-studio-review-2023-details.html
              - text: "- 12/12/2023"
            - listitem [ref=e330]:
              - link "Top 10 AI Tools in 2023 That Will Make Your Life Easier" [ref=e332] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2023/01/top-10-ai-tools-in-2023-that-will-make.html
              - text: "- 1/25/2023"
      - generic [ref=e334]:
        - generic [ref=e335]:
          - heading "Connect With us" [level=2] [ref=e337]
          - list [ref=e339]:
            - listitem [ref=e340]:
              - link "" [ref=e341] [cursor=pointer]:
                - /url: https://facebook.com/HYRTutorials
                - generic [ref=e342]: 
            - listitem [ref=e343]:
              - link "" [ref=e344] [cursor=pointer]:
                - /url: https://github.com/YadaGiriReddy/HYR-Tutorials
                - generic [ref=e345]: 
            - listitem [ref=e346]:
              - link "" [ref=e347] [cursor=pointer]:
                - /url: https://www.instagram.com/hyrtutorials
                - generic [ref=e348]: 
            - listitem [ref=e349]:
              - link "" [ref=e350] [cursor=pointer]:
                - /url: https://linkedin.com/company/hyrtutorials
                - generic [ref=e351]: 
            - listitem [ref=e352]:
              - link "" [ref=e353] [cursor=pointer]:
                - /url: https://t.me/hyrtutorials
                - generic [ref=e354]: 
            - listitem [ref=e355]:
              - link "" [ref=e356] [cursor=pointer]:
                - /url: https://youtube.com/hyrtutorials
                - generic [ref=e357]: 
        - generic [ref=e358]:
          - heading "Categories" [level=2] [ref=e360]
          - generic [ref=e361]:
            - link "Tutorials" [ref=e363] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
            - link "Java" [ref=e365] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
            - link "Testing" [ref=e367] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
            - link "AutomationTesting" [ref=e369] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
            - link "Web Automation" [ref=e371] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
            - link "TechNews" [ref=e373] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
            - link "Selenium" [ref=e375] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
            - link "Shorts" [ref=e377] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
            - link "TestNG" [ref=e379] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
            - link "SQL" [ref=e381] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
            - link "Eclipse" [ref=e383] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
            - link "Maven" [ref=e385] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
            - link "Apache POI" [ref=e387] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
            - link ".NET" [ref=e389] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
            - link "Windows Automation" [ref=e391] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e393]:
      - generic [ref=e394]:
        - text: Copyrights @ H Y R Tutorials - Designed by
        - link "Yada Giri Reddy" [ref=e395] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hyadagirireddy/
      - generic [ref=e396]:
        - text: Crafted with  by
        - link "TemplatesYard" [ref=e397] [cursor=pointer]:
          - /url: http://www.templatesyard.com/
        - text: "| Distributed by"
        - link "Blogger Themes" [ref=e398] [cursor=pointer]:
          - /url: http://www.mybloggerthemes.com/
    - text: 
  - insertion [ref=e399]:
    - iframe [ref=e402]:
      - iframe [ref=f10e1]:
        - generic [ref=f12e2]:
          - iframe [ref=f12e5]:
            - generic [ref=f15e2] [cursor=pointer]:
              - link:
                - /url: javascript:void(window.open(clickTag))
          - generic [ref=f12e6]:
            - generic:
              - img [ref=f12e10] [cursor=pointer]
              - button [ref=f12e13] [cursor=pointer]:
                - img [ref=f12e14]
  - generic [ref=e403]:
    - generic [ref=e404] [cursor=pointer]:
      - img [ref=e406]
      - link "Go to shopping options for Time & Calendars" [ref=e408]: Time & Calendars
    - button "Close shopping anchor" [ref=e409]
  - iframe [ref=e411]:
    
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
     |              ^ Error: page.goto: Test timeout of 50000ms exceeded.
  8  |   await page.waitForTimeout(50000);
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