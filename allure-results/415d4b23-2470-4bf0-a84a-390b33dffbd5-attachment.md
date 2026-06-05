# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Annotations.spec.ts >> Group of test cases >> Login with valid data
- Location: tests/Annotations.spec.ts:7:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/dashboard/"
Received: "http://orangehrm.qedgetech.com/symfony/web/index.php/dashboard"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "http://orangehrm.qedgetech.com/symfony/web/index.php/dashboard"

```

```yaml
- link "OrangeHRM":
  - /url: http://www.orangehrm.com/
  - img "OrangeHRM"
- link "Welcome Md":
  - /url: "#"
- link:
  - /url: /symfony/web/index.php/help/help?label=dashboard_index
- button "Marketplace"
- list:
  - listitem:
    - link "Admin":
      - /url: /symfony/web/index.php/admin/viewAdminModule
    - list:
      - listitem:
        - link "User Management":
          - /url: "#"
        - list:
          - listitem:
            - link "Users":
              - /url: /symfony/web/index.php/admin/viewSystemUsers
      - listitem:
        - link "Job":
          - /url: "#"
        - list:
          - listitem:
            - link "Job Titles":
              - /url: /symfony/web/index.php/admin/viewJobTitleList
          - listitem:
            - link "Pay Grades":
              - /url: /symfony/web/index.php/admin/viewPayGrades
          - listitem:
            - link "Employment Status":
              - /url: /symfony/web/index.php/admin/employmentStatus
          - listitem:
            - link "Job Categories":
              - /url: /symfony/web/index.php/admin/jobCategory
          - listitem:
            - link "Work Shifts":
              - /url: /symfony/web/index.php/admin/workShift
      - listitem:
        - link "Organization":
          - /url: "#"
        - list:
          - listitem:
            - link "General Information":
              - /url: /symfony/web/index.php/admin/viewOrganizationGeneralInformation
          - listitem:
            - link "Locations":
              - /url: /symfony/web/index.php/admin/viewLocations
          - listitem:
            - link "Structure":
              - /url: /symfony/web/index.php/admin/viewCompanyStructure
      - listitem:
        - link "Qualifications":
          - /url: "#"
        - list:
          - listitem:
            - link "Skills":
              - /url: /symfony/web/index.php/admin/viewSkills
          - listitem:
            - link "Education":
              - /url: /symfony/web/index.php/admin/viewEducation
          - listitem:
            - link "Licenses":
              - /url: /symfony/web/index.php/admin/viewLicenses
          - listitem:
            - link "Languages":
              - /url: /symfony/web/index.php/admin/viewLanguages
          - listitem:
            - link "Memberships":
              - /url: /symfony/web/index.php/admin/membership
      - listitem:
        - link "Nationalities":
          - /url: /symfony/web/index.php/admin/nationality
      - listitem:
        - link "Corporate Branding":
          - /url: /symfony/web/index.php/admin/addTheme
      - listitem:
        - link "Configuration":
          - /url: "#"
        - list:
          - listitem:
            - link "Email Configuration":
              - /url: /symfony/web/index.php/admin/listMailConfiguration
          - listitem:
            - link "Email Subscriptions":
              - /url: /symfony/web/index.php/admin/viewEmailNotification
          - listitem:
            - link "Localization":
              - /url: /symfony/web/index.php/admin/localization
          - listitem:
            - link "Language Packages":
              - /url: /symfony/web/index.php/admin/languagePackage
          - listitem:
            - link "Modules":
              - /url: /symfony/web/index.php/admin/viewModules
          - listitem:
            - link "Social Media Authentication":
              - /url: /symfony/web/index.php/admin/openIdProvider
          - listitem:
            - link "Register OAuth Client":
              - /url: /symfony/web/index.php/admin/registerOAuthClient
  - listitem:
    - link "PIM":
      - /url: /symfony/web/index.php/pim/viewPimModule
    - list:
      - listitem:
        - link "Configuration":
          - /url: "#"
        - list:
          - listitem:
            - link "Optional Fields":
              - /url: /symfony/web/index.php/pim/configurePim
          - listitem:
            - link "Custom Fields":
              - /url: /symfony/web/index.php/pim/listCustomFields
          - listitem:
            - link "Data Import":
              - /url: /symfony/web/index.php/admin/pimCsvImport
          - listitem:
            - link "Reporting Methods":
              - /url: /symfony/web/index.php/pim/viewReportingMethods
          - listitem:
            - link "Termination Reasons":
              - /url: /symfony/web/index.php/pim/viewTerminationReasons
      - listitem:
        - link "Employee List":
          - /url: /symfony/web/index.php/pim/viewEmployeeList/reset/1
      - listitem:
        - link "Add Employee":
          - /url: /symfony/web/index.php/pim/addEmployee
      - listitem:
        - link "Reports":
          - /url: /symfony/web/index.php/core/viewDefinedPredefinedReports/reportGroup/3/reportType/PIM_DEFINED
  - listitem:
    - link "Leave":
      - /url: /symfony/web/index.php/leave/viewLeaveModule
    - list:
      - listitem
  - listitem:
    - link "Time":
      - /url: /symfony/web/index.php/time/viewTimeModule
    - list:
      - listitem:
        - link "Timesheets":
          - /url: "#"
        - list:
          - listitem:
            - link "My Timesheets":
              - /url: /symfony/web/index.php/time/viewMyTimesheet
          - listitem:
            - link "Employee Timesheets":
              - /url: /symfony/web/index.php/time/viewEmployeeTimesheet
      - listitem:
        - link "Attendance":
          - /url: "#"
        - list:
          - listitem:
            - link "My Records":
              - /url: /symfony/web/index.php/attendance/viewMyAttendanceRecord
          - listitem:
            - link "Punch In/Out":
              - /url: /symfony/web/index.php/attendance/punchIn
          - listitem:
            - link "Employee Records":
              - /url: /symfony/web/index.php/attendance/viewAttendanceRecord
          - listitem:
            - link "Configuration":
              - /url: /symfony/web/index.php/attendance/configure
      - listitem:
        - link "Reports":
          - /url: "#"
        - list:
          - listitem:
            - link "Project Reports":
              - /url: /symfony/web/index.php/time/displayProjectReportCriteria?reportId=1
          - listitem:
            - link "Employee Reports":
              - /url: /symfony/web/index.php/time/displayEmployeeReportCriteria?reportId=2
          - listitem:
            - link "Attendance Summary":
              - /url: /symfony/web/index.php/time/displayAttendanceSummaryReportCriteria?reportId=4
      - listitem:
        - link "Project Info":
          - /url: "#"
        - list:
          - listitem:
            - link "Customers":
              - /url: /symfony/web/index.php/admin/viewCustomers
          - listitem:
            - link "Projects":
              - /url: /symfony/web/index.php/admin/viewProjects
  - listitem:
    - link "Recruitment":
      - /url: /symfony/web/index.php/recruitment/viewRecruitmentModule
    - list:
      - listitem:
        - link "Candidates":
          - /url: /symfony/web/index.php/recruitment/viewCandidates
      - listitem:
        - link "Vacancies":
          - /url: /symfony/web/index.php/recruitment/viewJobVacancy
  - listitem:
    - link "My Info":
      - /url: /symfony/web/index.php/pim/viewMyDetails
    - list:
      - listitem
  - listitem:
    - link "Performance":
      - /url: "#"
    - list:
      - listitem:
        - link "Configure":
          - /url: "#"
        - list:
          - listitem:
            - link "KPIs":
              - /url: /symfony/web/index.php/performance/searchKpi
          - listitem:
            - link "Trackers":
              - /url: /symfony/web/index.php/performance/addPerformanceTracker
      - listitem:
        - link "Manage Reviews":
          - /url: "#"
        - list:
          - listitem:
            - link "Manage Reviews":
              - /url: /symfony/web/index.php/performance/searchPerformancReview
          - listitem:
            - link "My Reviews":
              - /url: /symfony/web/index.php/performance/myPerformanceReview
          - listitem:
            - link "Review List":
              - /url: /symfony/web/index.php/performance/searchEvaluatePerformancReview
      - listitem:
        - link "My Trackers":
          - /url: /symfony/web/index.php/performance/viewMyPerformanceTrackerList
      - listitem:
        - link "Employee Trackers":
          - /url: /symfony/web/index.php/performance/viewEmployeePerformanceTrackerList
  - listitem:
    - link "Dashboard":
      - /url: /symfony/web/index.php/dashboard
    - list:
      - listitem
  - listitem:
    - link "Directory":
      - /url: /symfony/web/index.php/directory/viewDirectory/reset/1
    - list:
      - listitem
  - listitem:
    - link "Maintenance":
      - /url: /symfony/web/index.php/maintenance/purgeEmployee
    - list:
      - listitem:
        - link "Purge Records":
          - /url: "#"
        - list:
          - listitem:
            - link "Employee Records":
              - /url: /symfony/web/index.php/maintenance/purgeEmployee
          - listitem:
            - link "Candidate Records":
              - /url: /symfony/web/index.php/maintenance/purgeCandidateData
      - listitem:
        - link "Access Records":
          - /url: /symfony/web/index.php/maintenance/accessEmployeeData
  - listitem:
    - link "Buzz":
      - /url: /symfony/web/index.php/buzz/viewBuzz
    - list:
      - listitem
- heading "Dashboard" [level=1]
- group "Quick Launch":
  - text: Quick Launch
  - table:
    - rowgroup:
      - row "Assign Leave Leave List Timesheets Apply Leave My Leave My Timesheet":
        - cell "Assign Leave":
          - link "Assign Leave":
            - /url: /symfony/web/index.php/leave/assignLeave
            - img
            - text: Assign Leave
        - cell "Leave List":
          - link "Leave List":
            - /url: /symfony/web/index.php/leave/viewLeaveList
            - img
            - text: Leave List
        - cell "Timesheets":
          - link "Timesheets":
            - /url: /symfony/web/index.php/time/viewEmployeeTimesheet
            - img
            - text: Timesheets
        - cell "Apply Leave":
          - link "Apply Leave":
            - /url: /symfony/web/index.php/leave/applyLeave
            - img
            - text: Apply Leave
        - cell "My Leave":
          - link "My Leave":
            - /url: /symfony/web/index.php/leave/viewMyLeaveList
            - img
            - text: My Leave
        - cell "My Timesheet":
          - link "My Timesheet":
            - /url: /symfony/web/index.php/time/viewMyTimesheet
            - img
            - text: My Timesheet
- group "Employee Distribution by Subunit": Employee Distribution by Subunit 100%
- group "Legend":
  - text: Legend
  - table:
    - rowgroup:
      - row "Not assigned to Subunits":
        - cell
        - cell "Not assigned to Subunits"
- group "Pending Leave Requests":
  - text: Pending Leave Requests
  - table:
    - rowgroup:
      - row "No Records are Available":
        - cell "No Records are Available"
  - table:
    - rowgroup:
      - 'row "3 month(s) Total : 0 / 0"':
        - cell "3 month(s)"
        - 'cell "Total : 0 / 0"'
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | test.beforeEach(async ({ page }) => {
  3  |   await page.goto("http://orangehrm.qedgetech.com/");
  4  |   console.log("Running in beforeEach");
  5  | });
  6  | test.describe("Group of test cases", () => {
  7  |   test("Login with valid data", async ({ page }) => {
  8  |     await page.locator("#txtUsername").fill("Admin");
  9  |     await page.locator("#txtPassword").fill("Qedge123!@#");
  10 |     await page.locator("#btnLogin").click();
> 11 |     await expect(page).toHaveURL("/dashboard/");
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  12 |     console.log("Executiong Login with valid data");
  13 |   });
  14 |   test("Login with invalid data", async ({ page }) => {
  15 |     await page.locator("#txtUsername").fill("Admin34");
  16 |     await page.locator("#txtPassword").fill("Qedge123!@#");
  17 |     await page.locator("#btnLogin").click();
  18 |     //capture error message
  19 |     const errorMessage = page.locator("#spanMessage").textContent();
  20 |     console.log(errorMessage);
  21 |     await expect(page).toHaveURL("/dashboard/");
  22 |     console.log("Executiong Login with invalid data");
  23 |   });
  24 | });
  25 | test.afterEach(async ({ page }) => {
  26 |   page.close();
  27 |   console.log("Running in afterEach");
  28 | });
  29 | 
```