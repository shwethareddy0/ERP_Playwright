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
        - listitem [ref=e24]: Jun 1, 2026
        - listitem [ref=e25]:
          - link "Home" [ref=e26] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com
        - listitem [ref=e27]:
          - link "Contact" [ref=e28] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/p/contactus.html
    - generic [ref=e30]:
      - link "HYR" [ref=e35] [cursor=pointer]:
        - /url: https://www.hyrtutorials.com/
        - img "HYR" [ref=e36]
      - insertion [ref=e41]:
        - iframe [ref=e43]:
          - generic [active] [ref=f3e1]:
            - link "foxbamboo.com View PDF DOWNLOAD" [ref=f3e6] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CgV5QVG0eaqHsH-uby9YPnvDF0Q2tgKSchwHJ6emMyRXXrO-n_EcQASCYqMZwYMn25obIo_waoAHa3Yu2QsgBAagDAcgDywSqBJsCT9BiNGmoQvYmlE_P_UudK9Bia8OdrEoUCrs1StNjybbKUUq1_DgkAtQOurN_bQFyG0Svbd0-1PR7I5KEGcuFMsBPdA8UFd34BbbXE7--Cab6bSm4shO59pA1kz4erY7l523y1NjGVePPRLJB73SzX4ZgLJAZrZqwHztbyr5XNMACQ6tXPl2orAz0BH2f7_W3859gfFYMHXHSv7vLviHKff7hghE1maCNW3OkkJKTdUicCrbgQF7C7ju4kzBD0rc6N_kGrEiO6FjmCzzKY3_xUULHwYbQ3BFQ1U-BQnzMxeacycjHF6hn-JykU2v7npd7gC7jsrO1a0HTc66nRKrXYm7X1Zhu6_8dO6u1jBinaWMLjrwa8zWcmwuAucAE7t3V488FiAX_9M2YWIAH2pXclR2oB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOQEEi9_cE6WND6-r3s55QDYAGxCWAIZfkdcyVIgAoBmAsByAsBogwDkAEBqg0CVVPIDQHqDRMIq-v7veznlAMV683SBB0eeDHa8A0CiA4J2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKOTg0MzY0NDk3MlAGuhcCOAGqGBcJAAAAAEAsA0ESCjk4NDM2NDQ5NzIYAbIYCRICsV8YASIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIoeb7veznlAMV683SBB0eeDHaEAEYASAAEgKNZPD_BwE&num=1&cid=CAQSngIABaugfZWP8flGckjqc9Kd2ilfQnT7bv3YwCB_xcc9z7AHMin_RVeUwo6viwOB5xSRrn6x0S4uGXCSJM1fHPQMz79cQ4wePjbFRgNbCAQi-jUpKL7NQiFhI2XBdjyqX1vOaXbqVGT2oaniY4TxD9nuIFvTUATQkySgBdz5UJ1twgyHTEp-e5r35eb41rA1cvJ_CVy3W1gLy-EnjnnqTXUIpyVUqNjgRkBS5lW_xCPOXrTp7QxfwC-2ttBtYTpWcm8394sjkXPhskyfsofPcOA-JlQQU0x1kqJ2MTR-jQQC3olYgOBCB9nL1K7t3zcN6B8R-p-J3Bi6h2qR0PswoCBvzdX_hvFYOkST2bmjjrKZsWLxgN5pRN1Bxziyfp3DGAE&sig=AOD64_3uvyophtbpxdt5ZPSpih4MH7Hy1A&client=ca-pub-2190203024692607&rf=1&nb=2&adurl=https://foxbamboo.com/%3Fadgroup_id%3D193214115566%26placement_id%3Dwww.hyrtutorials.com%26gadp%3D1970028572%26creative_id%3D801140652447%26utm_source%3Dgoogle_b2b%26gad_source%3D5%26gad_campaignid%3D23673928319%26gclid%3DEAIaIQobChMIoeb7veznlAMV683SBB0eeDHaEAEYASAAEgKNZPD_BwE
              - generic [ref=f3e7]:
                - generic [ref=f3e10]:
                  - generic "foxbamboo.com" [ref=f3e11]
                  - generic "foxbamboo.com" [ref=f3e12]: View PDF
                - generic [ref=f3e16]:
                  - generic: DOWNLOAD
                  - img [ref=f3e17]
            - img [ref=f3e23] [cursor=pointer]
            - button [ref=f3e26] [cursor=pointer]:
              - img [ref=f3e27]
            - iframe
    - generic [ref=e45]:
      - listitem [ref=e46]:
        - link "Home" [ref=e47] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com/
          - text: Home
      - list [ref=e50]:
        - listitem [ref=e51]:
          - link "Tech News" [ref=e52] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/TechNews
        - listitem [ref=e53]:
          - link "Tutorials " [ref=e54] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/Tutorials
        - listitem [ref=e55]:
          - link "YouTube Courses " [ref=e56] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e57]:
          - link "Selenium Practice " [ref=e58] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e59]:
          - link "Contact" [ref=e60] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/p/contactus.html
    - generic [ref=e61]:
      - generic [ref=e68]:
        - heading "Calendars Practice" [level=1] [ref=e71]
        - article [ref=e72]:
          - generic [ref=e73]:
            - generic [ref=e74]: This page is used for practicing calendars or date pickers in web automation. We have many types of calendar available in HTML and here i have listed few which are used most widely in any web application.
            - table [ref=e75]:
              - rowgroup [ref=e76]:
                - row "First Date" [ref=e77]:
                  - cell "First Date" [ref=e78]
                  - cell [ref=e79]:
                    - textbox [ref=e80]
                - row "Second Date" [ref=e81]:
                  - cell "Second Date" [ref=e82]
                  - cell [ref=e83]:
                    - textbox [ref=e84]
                - row "Third Date" [ref=e85]:
                  - cell "Third Date" [ref=e86]
                  - cell [ref=e87]:
                    - textbox [ref=e88]
                - row "Fourth Date" [ref=e89]:
                  - cell "Fourth Date" [ref=e90]
                  - cell [ref=e91]:
                    - textbox [ref=e92]
                - row "Fifth Date" [ref=e93]:
                  - cell "Fifth Date" [ref=e94]
                  - cell [ref=e95]:
                    - textbox [ref=e96]
                - row "Sixth Date Calendar-icon" [ref=e97]:
                  - cell "Sixth Date" [ref=e98]
                  - cell "Calendar-icon" [ref=e99]:
                    - textbox [ref=e100]
                    - img "Calendar-icon" [ref=e101]
      - generic [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]:
            - heading "Support My Work" [level=2] [ref=e108]
            - link "Buy me a coffee" [ref=e111] [cursor=pointer]:
              - /url: https://buymeacoffee.com/yadagirireddy
              - img [ref=e112]
              - generic: Buy me a coffee
          - generic [ref=e127]:
            - heading "Subscribe to YouTube channels" [level=2] [ref=e129]
            - generic [ref=e130]:
              - iframe [ref=e132]:
                - generic [ref=f6e2]:
                  - link:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                    - img [ref=f6e6] [cursor=pointer]
                  - link "H Y R Tutorials" [ref=f6e7] [cursor=pointer]:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                  - generic [ref=f6e8]:
                    - button "YouTube" [ref=f6e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f6e11]
                    - button "74K" [ref=f6e12]
              - iframe [ref=e134]:
                - generic [ref=f7e2]:
                  - link:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                    - img [ref=f7e6] [cursor=pointer]
                  - link "H Y R Tutorials - Telugu" [ref=f7e7] [cursor=pointer]:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                  - generic [ref=f7e8]:
                    - button "YouTube" [ref=f7e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f7e11]
                    - button "152K" [ref=f7e12]
          - generic [ref=e135]:
            - heading "Telegram" [level=2] [ref=e137]
            - link "Join Telegram Channel" [ref=e139] [cursor=pointer]:
              - /url: https://xn--r1a.click/hyrtutorials
              - img [ref=e140]
              - text: Join Telegram Channel
          - heading "Facebook" [level=2] [ref=e145]
          - generic [ref=e146]:
            - heading "Twitter" [level=2] [ref=e148]
            - iframe [ref=e150]:
              - link "Follow @hyrtutorials" [ref=f11e4] [cursor=pointer]:
                - /url: https://x.com/intent/follow?original_referer=https%3A%2F%2Fwww.hyrtutorials.com%2F&ref_src=twsrc%5Etfw%7Ctwcamp%5Ebuttonembed%7Ctwterm%5Efollow%7Ctwgr%5Ehyrtutorials&region=follow_link&screen_name=hyrtutorials
                - generic [ref=f11e6]: Follow @hyrtutorials
        - generic [ref=e151]:
          - list [ref=e152]:
            - listitem [ref=e153]:
              - link "Popular" [ref=e154] [cursor=pointer]:
                - /url: "#tabside1"
            - listitem [ref=e155]:
              - link "Recent" [ref=e156] [cursor=pointer]:
                - /url: "#tabside2"
            - listitem [ref=e157]:
              - link "Comments" [ref=e158] [cursor=pointer]:
                - /url: "#tabside3"
          - list [ref=e162]:
            - listitem [ref=e163]:
              - generic [ref=e164]:
                - link "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e166] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
                  - img "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e167]
                - link "Perform Mouse Actions in Selenium WebDriver - Part 23" [ref=e169] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
            - listitem [ref=e170]:
              - generic [ref=e171]:
                - link "1" [ref=e173] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
                  - img "1" [ref=e174]
                - link "What is Java?" [ref=e176] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
            - listitem [ref=e177]:
              - generic [ref=e178]:
                - link "Arrays%20(Single-dimensional)%20in%20Java" [ref=e180] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
                  - img "Arrays%20(Single-dimensional)%20in%20Java" [ref=e181]
                - link "Arrays in Java" [ref=e183] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - listitem [ref=e184]:
              - generic [ref=e185]:
                - link "31" [ref=e187] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
                  - img "31" [ref=e188]
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e190] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - listitem [ref=e191]:
              - generic [ref=e192]:
                - link "Apache+maven" [ref=e194] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
                  - img "Apache+maven" [ref=e195]
                - link "Maven uninstallation on Microsoft Windows" [ref=e197] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
          - text:     
        - generic [ref=e198]:
          - generic [ref=e199]:
            - heading "Archive" [level=2] [ref=e201]
            - combobox [ref=e205]:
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
          - generic [ref=e206]:
            - heading "Tags" [level=2] [ref=e208]
            - generic [ref=e209]:
              - link ".NET" [ref=e211] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
              - link "Apache POI" [ref=e213] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
              - link "AutomationTesting" [ref=e215] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
              - link "Eclipse" [ref=e217] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
              - link "Java" [ref=e219] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
              - link "Maven" [ref=e221] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
              - link "Selenium" [ref=e223] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
              - link "Shorts" [ref=e225] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
              - link "SQL" [ref=e227] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
              - link "TechNews" [ref=e229] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
              - link "Testing" [ref=e231] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
              - link "TestNG" [ref=e233] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
              - link "Tutorials" [ref=e235] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
              - link "Web Automation" [ref=e237] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
              - link "Windows Automation" [ref=e239] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e241]:
      - generic [ref=e244]:
        - heading "Recent Tutorials" [level=2] [ref=e246]
        - generic [ref=e248]:
          - generic [ref=e249]:
            - link [ref=e250] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - generic [ref=e252]:
              - heading "Arrays in Java" [level=3] [ref=e253]:
                - link "Arrays in Java" [ref=e254] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
              - text: Yada Giri ReddyApr 16, 2023
          - generic [ref=e255]:
            - link [ref=e256] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - generic [ref=e258]:
              - heading "Write a java program to print the English Alphabet in Upper case and Lower case" [level=3] [ref=e259]:
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e260] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
              - text: Yada Giri ReddyApr 08, 2023
          - generic [ref=e261]:
            - link [ref=e262] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
            - generic [ref=e264]:
              - heading "Write a java program to print the factors of a given number" [level=3] [ref=e265]:
                - link "Write a java program to print the factors of a given number" [ref=e266] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
              - text: Yada Giri ReddyApr 05, 2023
          - generic [ref=e267]:
            - link [ref=e268] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
            - generic [ref=e270]:
              - heading "Write a java program to print the factorial of a given number" [level=3] [ref=e271]:
                - link "Write a java program to print the factorial of a given number" [ref=e272] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
              - text: Yada Giri ReddyApr 02, 2023
          - generic [ref=e273]:
            - link [ref=e274] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
            - generic [ref=e276]:
              - heading "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [level=3] [ref=e277]:
                - link "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [ref=e278] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
              - text: Yada Giri ReddyMar 30, 2023
      - generic [ref=e280]:
        - generic [ref=e281]:
          - heading "Total Pageviews" [level=2] [ref=e283]
          - generic [ref=e286]:
            - strong [ref=e288]: "1"
            - strong [ref=e291]: "4"
            - strong [ref=e294]: "9"
            - strong [ref=e297]: "2"
            - strong [ref=e300]: "5"
            - strong [ref=e303]: "2"
            - strong [ref=e306]: "4"
            - strong [ref=e309]: "4"
        - generic [ref=e311]:
          - heading [level=2] [ref=e313]
          - list [ref=e315]:
            - listitem [ref=e316]:
              - link "How I Get Free Traffic from ChatGPT in 2025 (AIO vs SEO)" [ref=e318] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/12/how-i-get-free-traffic-from-chatgpt-in.html
              - text: "- 12/3/2025"
            - listitem [ref=e319]:
              - 'link "What is Blockchain: Everything You Need to Know (2025)" [ref=e321] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2025/11/what-is-blockchain-everything-you-need.html
              - text: "- 11/24/2025"
            - listitem [ref=e322]:
              - link "Top 10 AI Tools That Will Transform Your Content Creation in 2025" [ref=e324] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/01/top-10-ai-tools-that-will-transform.html
              - text: "- 1/2/2025"
            - listitem [ref=e325]:
              - 'link "LimeWire AI Studio Review 2023: Details, Pricing & Features" [ref=e327] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2023/12/limewire-ai-studio-review-2023-details.html
              - text: "- 12/12/2023"
            - listitem [ref=e328]:
              - link "Top 10 AI Tools in 2023 That Will Make Your Life Easier" [ref=e330] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2023/01/top-10-ai-tools-in-2023-that-will-make.html
              - text: "- 1/25/2023"
      - generic [ref=e332]:
        - generic [ref=e333]:
          - heading "Connect With us" [level=2] [ref=e335]
          - list [ref=e337]:
            - listitem [ref=e338]:
              - link:
                - /url: https://facebook.com/HYRTutorials
            - listitem [ref=e339]:
              - link:
                - /url: https://github.com/YadaGiriReddy/HYR-Tutorials
            - listitem [ref=e340]:
              - link:
                - /url: https://www.instagram.com/hyrtutorials
            - listitem [ref=e341]:
              - link:
                - /url: https://linkedin.com/company/hyrtutorials
            - listitem [ref=e342]:
              - link:
                - /url: https://t.me/hyrtutorials
            - listitem [ref=e343]:
              - link:
                - /url: https://youtube.com/hyrtutorials
        - generic [ref=e344]:
          - heading "Categories" [level=2] [ref=e346]
          - generic [ref=e347]:
            - link "Tutorials" [ref=e349] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
            - link "Java" [ref=e351] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
            - link "Testing" [ref=e353] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
            - link "AutomationTesting" [ref=e355] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
            - link "Web Automation" [ref=e357] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
            - link "TechNews" [ref=e359] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
            - link "Selenium" [ref=e361] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
            - link "Shorts" [ref=e363] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
            - link "TestNG" [ref=e365] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
            - link "SQL" [ref=e367] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
            - link "Eclipse" [ref=e369] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
            - link "Maven" [ref=e371] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
            - link "Apache POI" [ref=e373] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
            - link ".NET" [ref=e375] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
            - link "Windows Automation" [ref=e377] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e379]:
      - generic [ref=e380]:
        - text: Copyrights @ H Y R Tutorials - Designed by
        - link "Yada Giri Reddy" [ref=e381] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hyadagirireddy/
      - generic [ref=e382]:
        - text: Crafted with by
        - link "TemplatesYard" [ref=e383] [cursor=pointer]:
          - /url: http://www.templatesyard.com/
        - text: "| Distributed by"
        - link "Blogger Themes" [ref=e384] [cursor=pointer]:
          - /url: http://www.mybloggerthemes.com/
  - iframe [ref=e385]:
    
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling Calendar", async ({ page }) => {
  4  |   const day = "10";
  5  |   const month = "August";
  6  |   const year = "2000";
> 7  |   await page.goto("https://www.hyrtutorials.com/p/calendar-practice.html");
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  8  |   await page.waitForTimeout(4000);
  9  |   await page.locator("img.ui-datepicker-trigger").click();
  10 |   const calMonth = page.locator(".ui-datepicker-month");
  11 |   const calYear = page.locator(".ui-datepicker-year");
  12 |   while (
  13 |     (await calYear.textContent()) == year &&
  14 |     (await calMonth.textContent()) == month
  15 |   ) {
  16 |     await page.locator(".ui-datepicker-prev ui-corner-all").click();
  17 |   }
  18 |   await page.getByText(day, { exact: true }).last().click();
  19 |   await page.waitForTimeout(2000);
  20 |   await expect(page.locator("#sixth_date_picker")).toHaveValue("08/10/2000");
  21 |   await page.waitForTimeout(5000);
  22 |   const dateValue = await page.locator("#sixth_date_picker").inputValue();
  23 |   console.log(dateValue);
  24 | });
  25 | 
```