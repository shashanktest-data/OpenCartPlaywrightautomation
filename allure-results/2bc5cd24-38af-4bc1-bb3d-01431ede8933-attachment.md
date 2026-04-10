# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginDataDriven.spec.ts >> DDT login for testjoyxyz@pw.com
- Location: tests\LoginDataDriven.spec.ts:30:9

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import { HomePage } from "../pages/HomePage";
  3  | import {LoginPage} from "../pages/LoginPage";
  4  | import {MyAccountPage} from "../pages/MyAccountPage"
  5  | import { TestConfig } from "../test.config";
  6  | let config:TestConfig;
  7  | let homePage:HomePage;
  8  | let loginPage:LoginPage;
  9  | let myAccountPage:MyAccountPage;
  10 | const data=[{username:"testjoy2@pw.com",password:"abc123"},{username:"testjoyxyz@pw.com",password:"abc12322"}]
  11 | 
  12 | test.beforeEach("before each",async({page})=>{
  13 | 
  14 |    config=new TestConfig();
  15 |     await page.goto(config.appURL)
  16 |     homePage=new HomePage(page);
  17 |      loginPage=new LoginPage(page);
  18 |         myAccountPage=new MyAccountPage(page);
  19 |     
  20 | 
  21 |     
  22 | })
  23 | 
  24 | test.afterEach("after each",async({page})=>{
  25 | 
  26 |     await page.close();
  27 | })
  28 | for(const req of data)
  29 | {
  30 |     test(`DDT login for ${req.username}`,async({page})=>{
  31 | 
  32 |         homePage.clickMyAccountLink();
  33 |         await page.waitForTimeout(3000)
  34 |     homePage.clickLoginLink();
  35 |       const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
> 36 |         expect(loginBtnVisibility).toBeTruthy();
     |                                    ^ Error: expect(received).toBeTruthy()
  37 |     loginPage.setemail(req.username);
  38 |     loginPage.setpassword(req.password);
  39 |     loginPage.clickLogin();
  40 | 
  41 | 
  42 |     })
  43 | }
```