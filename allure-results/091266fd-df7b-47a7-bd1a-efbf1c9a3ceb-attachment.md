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
  - insertion [ref=e2]:
    - iframe [ref=e5]:
      - iframe [ref=f14e1]:
        - generic [ref=f19e2]:
          - iframe [ref=f19e5]:
            - generic [ref=f29e2] [cursor=pointer]:
              - link:
                - /url: javascript:void(window.open(clickTag))
          - generic [ref=f19e6]:
            - generic:
              - img [ref=f19e10] [cursor=pointer]
              - button [ref=f19e13] [cursor=pointer]:
                - img [ref=f19e14]
  - generic [ref=e6]:
    - generic [ref=e8]:
      - generic [ref=e9]:
        - generic:
          - generic:
            - list:
              - listitem [ref=e10]:
                - link "" [ref=e11] [cursor=pointer]:
                  - /url: https://www.facebook.com/HYRTutorials/
              - listitem [ref=e12]:
                - link "" [ref=e13] [cursor=pointer]:
                  - /url: https://twitter.com/hyrtutorials
              - listitem [ref=e14]:
                - link "" [ref=e15] [cursor=pointer]:
                  - /url: https://github.com/YadaGiriReddy/
              - listitem [ref=e16]:
                - link "" [ref=e17] [cursor=pointer]:
                  - /url: https://www.instagram.com/hyrtutorials/
              - listitem [ref=e18]:
                - link "" [ref=e19] [cursor=pointer]:
                  - /url: https://www.linkedin.com/company/hyrtutorials/
              - listitem [ref=e20]:
                - link "" [ref=e21] [cursor=pointer]:
                  - /url: https://www.youtube.com/hyrtutorials
      - list [ref=e27]:
        - listitem [ref=e28]:
          - generic [ref=e29]: 
          - text: Jun 1, 2026
        - listitem [ref=e30]:
          - link "Home" [ref=e31] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com
        - listitem [ref=e32]:
          - link "Contact" [ref=e33] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/p/contactus.html
    - generic [ref=e35]:
      - link "HYR" [ref=e40] [cursor=pointer]:
        - /url: https://www.hyrtutorials.com/
        - img "HYR" [ref=e41]
      - insertion [ref=e46]:
        - iframe [ref=e48]:
          - generic [active] [ref=f10e1]:
            - link "Balloon Files Download DOWNLOAD" [ref=f10e6] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=COzTGkWweapGJJrP6mtUPo_LI8QfV5su8hwGVr7vO0BWrhZzHpkgQASCYqMZwYMn25obIo_waoAHd1KyzQ8gBAagDAcgDywSqBJICT9DKpwf9Nh_gDf-IVzMdBmsQWaNqUJls_6ri2EIxhYE5m3lx2I92K_vWOb0zvbDXZGJHuclPq5sHpCwmBpf7zw6T7MEArEyfcjBuIL5gpAXOE8X20QJuclXEE__U9NJ5ULQBpZeNnHCNs6nr85k-xQR_LtLAZcfeQsYMqaYlv3qEpb9NBta8bISyti4OS3HoCnJI1r3d5AUgQNhejHjfmQnLo3nhWUXBBa29s_fa4wbBYkkMxGWfPFlqNVBoDu8BW51tI0Zsbd9BltU0SYVBbi9KqfINTQnrOvJUzykJe-8mVbLcfLpQWaI40o7v-rkeQF1AueJpdp0Zgk0hkv2iTLKPY3hP05hkj-HEEUNr9dl4TcAEptfA9NcFiAXNlOzwWIAH3Yz9kh6oB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOQEEi9_cE6WIH8g-Hr55QDYAGxCezB6Pdc2mPAgAoBmAsByAsBqg0CVVPIDQHqDRMIppqE4evnlAMVM72mBB0jOTJ-8A0CiA4J2BMM0BUByhYCCgD4FgGAFwGyFxAYASoKOTg0MzY0NDk3MlAGuhcCOAGqGBcJAAAAADQ4HEESCjk4NDM2NDQ5NzIYAbIYCRICsV8YASIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMI0ZWE4evnlAMVM72mBB0jOTJ-EAEYASAAEgKq_vD_BwE&num=1&cid=CAQSjAIAEQoqgYEsTRvdHN-ep2BoE2DhEWJPgjn3YVwB7S_HUQMVdnorgp37UlmLV2yLOrpjfR4xO3rtqVY_ejafvVMLz4rYe6ruvkLwOPFE4-YGwdebDA1Bm9pNRqE_0OGRnWYITMVNJil1mC-wcFCiesk2Ct0Vxx5e_KgVXnNT02MPrZaX0V81gLnWfinPA2kdd-Xynb39LrvgodPQmMilGXEwA9NQZ3T3hkq6-6w2TSlb1mJEhEKTSrdvHb3dw7cGag3-dhlGiBjr6kMhaB2Urs_2N0LFurYKXWvRCbT6U-68p5qSc2CUUqO9oW9p8--lAmLw9Z328ajK04MAR5NClcUE8GRA_JKyDhBSg6Y_GAE&sig=AOD64_07jyN9HqvpO13xt04QxSmJv82GTQ&client=ca-pub-2190203024692607&rf=1&nb=2&adurl=https://www.balloonsfiles.com/wow/%3Fbetsdcjw%3Dopifszexpa%26cjwks%3D7386482195%26gad_source%3D5%26gad_campaignid%3D23858973261%26gclid%3DEAIaIQobChMI0ZWE4evnlAMVM72mBB0jOTJ-EAEYASAAEgKq_vD_BwE
              - generic [ref=f10e7]:
                - generic [ref=f10e10]:
                  - generic "Balloon Files" [ref=f10e11]
                  - generic "Balloon Files" [ref=f10e12]:
                    - generic [ref=f10e13]: Download
                - generic [ref=f10e16]:
                  - generic:
                    - generic: DOWNLOAD
            - img [ref=f10e21] [cursor=pointer]
            - button [ref=f10e24] [cursor=pointer]:
              - img [ref=f10e25]
    - generic [ref=e50]:
      - listitem [ref=e51]:
        - link " Home" [ref=e52] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com/
          - generic [ref=e53]: 
          - text: Home
      - list [ref=e56]:
        - listitem [ref=e57]:
          - link "Tech News" [ref=e58] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/TechNews
        - listitem [ref=e59]:
          - link "Tutorials " [ref=e60] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/search/label/Tutorials
        - listitem [ref=e61]:
          - link "YouTube Courses " [ref=e62] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e63]:
          - link "Selenium Practice " [ref=e64] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e65]:
          - link "Contact" [ref=e66] [cursor=pointer]:
            - /url: https://www.hyrtutorials.com/p/contactus.html
    - generic [ref=e67]:
      - generic [ref=e74]:
        - heading "Calendars Practice" [level=1] [ref=e77]
        - article [ref=e78]:
          - generic [ref=e79]:
            - generic [ref=e80]: This page is used for practicing calendars or date pickers in web automation. We have many types of calendar available in HTML and here i have listed few which are used most widely in any web application.
            - table [ref=e81]:
              - rowgroup [ref=e82]:
                - row "First Date" [ref=e83]:
                  - cell "First Date" [ref=e84]
                  - cell [ref=e85]:
                    - textbox [ref=e86]
                - row "Second Date" [ref=e87]:
                  - cell "Second Date" [ref=e88]
                  - cell [ref=e89]:
                    - textbox [ref=e90]
                - row "Third Date" [ref=e91]:
                  - cell "Third Date" [ref=e92]
                  - cell [ref=e93]:
                    - textbox [ref=e94]
                - row "Fourth Date" [ref=e95]:
                  - cell "Fourth Date" [ref=e96]
                  - cell [ref=e97]:
                    - textbox [ref=e98]
                - row "Fifth Date" [ref=e99]:
                  - cell "Fifth Date" [ref=e100]
                  - cell [ref=e101]:
                    - textbox [ref=e102]
                - row "Sixth Date Calendar-icon" [ref=e103]:
                  - cell "Sixth Date" [ref=e104]
                  - cell "Calendar-icon" [ref=e105]:
                    - textbox [ref=e106]
                    - img "Calendar-icon" [ref=e107]
      - generic [ref=e110]:
        - generic [ref=e111]:
          - generic [ref=e112]:
            - heading "Support My Work" [level=2] [ref=e114]
            - link "Buy me a coffee" [ref=e117] [cursor=pointer]:
              - /url: https://buymeacoffee.com/yadagirireddy
              - img [ref=e118]
              - generic: Buy me a coffee
          - generic [ref=e133]:
            - heading "Subscribe to YouTube channels" [level=2] [ref=e135]
            - generic [ref=e136]:
              - iframe [ref=e138]:
                - generic [ref=f5e2]:
                  - link:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                    - img [ref=f5e6] [cursor=pointer]
                  - link "H Y R Tutorials" [ref=f5e7] [cursor=pointer]:
                    - /url: /channel/UCzFPWBdClpZ9afmmyhho4Rg
                  - generic [ref=f5e8]:
                    - button "YouTube" [ref=f5e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f5e11]
                    - button "74K" [ref=f5e12]
              - iframe [ref=e140]:
                - generic [ref=f6e2]:
                  - link:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                    - img [ref=f6e6] [cursor=pointer]
                  - link "H Y R Tutorials - Telugu" [ref=f6e7] [cursor=pointer]:
                    - /url: /channel/UC1Bbtdbpfert8leeKx2mssw
                  - generic [ref=f6e8]:
                    - button "YouTube" [ref=f6e9] [cursor=pointer]:
                      - generic "YouTube" [ref=f6e11]
                    - button "152K" [ref=f6e12]
          - generic [ref=e141]:
            - heading "Telegram" [level=2] [ref=e143]
            - link "Join Telegram Channel" [ref=e145] [cursor=pointer]:
              - /url: https://xn--r1a.click/hyrtutorials
              - img [ref=e146]
              - text: Join Telegram Channel
          - heading "Facebook" [level=2] [ref=e151]
          - generic [ref=e152]:
            - heading "Twitter" [level=2] [ref=e154]
            - iframe [ref=e156]:
              - link "Follow @hyrtutorials" [ref=f23e4] [cursor=pointer]:
                - /url: https://x.com/intent/follow?original_referer=https%3A%2F%2Fwww.hyrtutorials.com%2F&ref_src=twsrc%5Etfw%7Ctwcamp%5Ebuttonembed%7Ctwterm%5Efollow%7Ctwgr%5Ehyrtutorials&region=follow_link&screen_name=hyrtutorials
                - generic [ref=f23e6]: Follow @hyrtutorials
        - generic [ref=e157]:
          - list [ref=e158]:
            - listitem [ref=e159]:
              - link "Popular" [ref=e160] [cursor=pointer]:
                - /url: "#tabside1"
            - listitem [ref=e161]:
              - link "Recent" [ref=e162] [cursor=pointer]:
                - /url: "#tabside2"
            - listitem [ref=e163]:
              - link "Comments" [ref=e164] [cursor=pointer]:
                - /url: "#tabside3"
          - list [ref=e168]:
            - listitem [ref=e169]:
              - generic [ref=e170]:
                - link "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e172] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
                  - img "Perform+Mouse+Actions+in+Selenium+WebDriver" [ref=e173]
                - link "Perform Mouse Actions in Selenium WebDriver - Part 23" [ref=e175] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2021/07/perform-mouse-actions-in-selenium.html
            - listitem [ref=e176]:
              - generic [ref=e177]:
                - link "1" [ref=e179] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
                  - img "1" [ref=e180]
                - link "What is Java?" [ref=e182] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/01/what-is-java.html
            - listitem [ref=e183]:
              - generic [ref=e184]:
                - link "Arrays%20(Single-dimensional)%20in%20Java" [ref=e186] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
                  - img "Arrays%20(Single-dimensional)%20in%20Java" [ref=e187]
                - link "Arrays in Java" [ref=e189] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - listitem [ref=e190]:
              - generic [ref=e191]:
                - link "31" [ref=e193] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
                  - img "31" [ref=e194]
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e196] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - listitem [ref=e197]:
              - generic [ref=e198]:
                - link "Apache+maven" [ref=e200] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
                  - img "Apache+maven" [ref=e201]
                - link "Maven uninstallation on Microsoft Windows" [ref=e203] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2019/09/maven-uninstallation-on-microsoft.html
          - text:     
        - generic [ref=e204]:
          - generic [ref=e205]:
            - heading "Archive" [level=2] [ref=e207]
            - combobox [ref=e211]:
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
          - generic [ref=e212]:
            - heading "Tags" [level=2] [ref=e214]
            - generic [ref=e215]:
              - link ".NET" [ref=e217] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
              - link "Apache POI" [ref=e219] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
              - link "AutomationTesting" [ref=e221] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
              - link "Eclipse" [ref=e223] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
              - link "Java" [ref=e225] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
              - link "Maven" [ref=e227] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
              - link "Selenium" [ref=e229] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
              - link "Shorts" [ref=e231] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
              - link "SQL" [ref=e233] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
              - link "TechNews" [ref=e235] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
              - link "Testing" [ref=e237] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
              - link "TestNG" [ref=e239] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
              - link "Tutorials" [ref=e241] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
              - link "Web Automation" [ref=e243] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
              - link "Windows Automation" [ref=e245] [cursor=pointer]:
                - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e247]:
      - generic [ref=e250]:
        - heading "Recent Tutorials" [level=2] [ref=e252]
        - generic [ref=e254]:
          - generic [ref=e255]:
            - link [ref=e256] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
            - generic [ref=e258]:
              - heading "Arrays in Java" [level=3] [ref=e259]:
                - link "Arrays in Java" [ref=e260] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/arrays-in-java.html
              - text: Yada Giri ReddyApr 16, 2023
          - generic [ref=e261]:
            - link [ref=e262] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
            - generic [ref=e264]:
              - heading "Write a java program to print the English Alphabet in Upper case and Lower case" [level=3] [ref=e265]:
                - link "Write a java program to print the English Alphabet in Upper case and Lower case" [ref=e266] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/print-the-English-Alphabet-in-Upper-case-and-Lower-case.html
              - text: Yada Giri ReddyApr 08, 2023
          - generic [ref=e267]:
            - link [ref=e268] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
            - generic [ref=e270]:
              - heading "Write a java program to print the factors of a given number" [level=3] [ref=e271]:
                - link "Write a java program to print the factors of a given number" [ref=e272] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factors-of-a-given-number.html
              - text: Yada Giri ReddyApr 05, 2023
          - generic [ref=e273]:
            - link [ref=e274] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
            - generic [ref=e276]:
              - heading "Write a java program to print the factorial of a given number" [level=3] [ref=e277]:
                - link "Write a java program to print the factorial of a given number" [ref=e278] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/04/factorial-of-a-given number.html
              - text: Yada Giri ReddyApr 02, 2023
          - generic [ref=e279]:
            - link [ref=e280] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
            - generic [ref=e282]:
              - heading "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [level=3] [ref=e283]:
                - link "Write a java program to print the sum of the even numbers ranging from 8 to 250 using for loop" [ref=e284] [cursor=pointer]:
                  - /url: https://www.hyrtutorials.com/2023/03/sumof-the-even-numbers-ranging-from-8-to-250-using-for-loop.html
              - text: Yada Giri ReddyMar 30, 2023
      - generic [ref=e286]:
        - generic [ref=e287]:
          - heading "Total Pageviews" [level=2] [ref=e289]
          - generic [ref=e292]:
            - strong [ref=e294]: "1"
            - strong [ref=e297]: "4"
            - strong [ref=e300]: "9"
            - strong [ref=e303]: "2"
            - strong [ref=e306]: "5"
            - strong [ref=e309]: "1"
            - strong [ref=e312]: "8"
            - strong [ref=e315]: "0"
        - generic [ref=e317]:
          - heading [level=2] [ref=e319]
          - list [ref=e321]:
            - listitem [ref=e322]:
              - link "How I Get Free Traffic from ChatGPT in 2025 (AIO vs SEO)" [ref=e324] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/12/how-i-get-free-traffic-from-chatgpt-in.html
              - text: "- 12/3/2025"
            - listitem [ref=e325]:
              - 'link "What is Blockchain: Everything You Need to Know (2025)" [ref=e327] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2025/11/what-is-blockchain-everything-you-need.html
              - text: "- 11/24/2025"
            - listitem [ref=e328]:
              - link "Top 10 AI Tools That Will Transform Your Content Creation in 2025" [ref=e330] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2025/01/top-10-ai-tools-that-will-transform.html
              - text: "- 1/2/2025"
            - listitem [ref=e331]:
              - 'link "LimeWire AI Studio Review 2023: Details, Pricing & Features" [ref=e333] [cursor=pointer]':
                - /url: https://techncruncher.blogspot.com/2023/12/limewire-ai-studio-review-2023-details.html
              - text: "- 12/12/2023"
            - listitem [ref=e334]:
              - link "Top 10 AI Tools in 2023 That Will Make Your Life Easier" [ref=e336] [cursor=pointer]:
                - /url: https://techncruncher.blogspot.com/2023/01/top-10-ai-tools-in-2023-that-will-make.html
              - text: "- 1/25/2023"
      - generic [ref=e338]:
        - generic [ref=e339]:
          - heading "Connect With us" [level=2] [ref=e341]
          - list [ref=e343]:
            - listitem [ref=e344]:
              - link "" [ref=e345] [cursor=pointer]:
                - /url: https://facebook.com/HYRTutorials
                - generic [ref=e346]: 
            - listitem [ref=e347]:
              - link "" [ref=e348] [cursor=pointer]:
                - /url: https://github.com/YadaGiriReddy/HYR-Tutorials
                - generic [ref=e349]: 
            - listitem [ref=e350]:
              - link "" [ref=e351] [cursor=pointer]:
                - /url: https://www.instagram.com/hyrtutorials
                - generic [ref=e352]: 
            - listitem [ref=e353]:
              - link "" [ref=e354] [cursor=pointer]:
                - /url: https://linkedin.com/company/hyrtutorials
                - generic [ref=e355]: 
            - listitem [ref=e356]:
              - link "" [ref=e357] [cursor=pointer]:
                - /url: https://t.me/hyrtutorials
                - generic [ref=e358]: 
            - listitem [ref=e359]:
              - link "" [ref=e360] [cursor=pointer]:
                - /url: https://youtube.com/hyrtutorials
                - generic [ref=e361]: 
        - generic [ref=e362]:
          - heading "Categories" [level=2] [ref=e364]
          - generic [ref=e365]:
            - link "Tutorials" [ref=e367] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Tutorials?&max-results=6
            - link "Java" [ref=e369] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Java?&max-results=6
            - link "Testing" [ref=e371] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Testing?&max-results=6
            - link "AutomationTesting" [ref=e373] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/AutomationTesting?&max-results=6
            - link "Web Automation" [ref=e375] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Web%20Automation?&max-results=6
            - link "TechNews" [ref=e377] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TechNews?&max-results=6
            - link "Selenium" [ref=e379] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Selenium?&max-results=6
            - link "Shorts" [ref=e381] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Shorts?&max-results=6
            - link "TestNG" [ref=e383] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/TestNG?&max-results=6
            - link "SQL" [ref=e385] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/SQL?&max-results=6
            - link "Eclipse" [ref=e387] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Eclipse?&max-results=6
            - link "Maven" [ref=e389] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Maven?&max-results=6
            - link "Apache POI" [ref=e391] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Apache%20POI?&max-results=6
            - link ".NET" [ref=e393] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/.NET?&max-results=6
            - link "Windows Automation" [ref=e395] [cursor=pointer]:
              - /url: https://www.hyrtutorials.com/search/label/Windows%20Automation?&max-results=6
    - generic [ref=e397]:
      - generic [ref=e398]:
        - text: Copyrights @ H Y R Tutorials - Designed by
        - link "Yada Giri Reddy" [ref=e399] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hyadagirireddy/
      - generic [ref=e400]:
        - text: Crafted with  by
        - link "TemplatesYard" [ref=e401] [cursor=pointer]:
          - /url: http://www.templatesyard.com/
        - text: "| Distributed by"
        - link "Blogger Themes" [ref=e402] [cursor=pointer]:
          - /url: http://www.mybloggerthemes.com/
    - text: 
  - iframe [ref=e403]:
    
  - generic [ref=e404]:
    - generic [ref=e405] [cursor=pointer]:
      - img [ref=e407]
      - link "Go to shopping options for Development Tools" [ref=e409]: Development Tools
    - button "Close shopping anchor" [ref=e410]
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
  16 |     await page.locator("a[title='Prev']").click();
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