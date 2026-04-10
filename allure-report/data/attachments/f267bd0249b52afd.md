# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> sanity positive login flow
- Location: tests\login.spec.ts:24:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import { HomePage } from "../pages/HomePage";
  3  | import { LoginPage } from "../pages/LoginPage";
  4  | import { TestConfig } from "../test.config";
  5  | import { MyAccountPage } from "../pages/MyAccountPage";
  6  | let config:TestConfig;
  7  | let homePage:HomePage;
  8  | let loginPage:LoginPage;
  9  | let myAccountPage:MyAccountPage;
  10 | test.beforeEach("before each",async({page})=>{
  11 | 
  12 |   config=new TestConfig()
  13 |     await page.goto(config.appURL)
  14 |     homePage=new HomePage(page);
  15 |     loginPage=new LoginPage(page);
  16 |     myAccountPage=new MyAccountPage(page);
  17 | })
  18 | 
  19 | test.afterEach("after each",async({page})=>{
  20 | 
  21 |     await page.close();
  22 | })
  23 | 
  24 | test("sanity positive login flow",async({page})=>{
  25 | 
  26 | 
  27 |     await homePage.clickMyAccountLink();
  28 |     await homePage.clickLoginLink();
  29 |     //const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
  30 |     //expect(loginBtnVisibility).toBeTruthy();
  31 |     await loginPage.verifyLoginPageDisplayed();
  32 |     await loginPage.loginSuccess(config.email,config.password);
  33 |     await page.pause();
  34 |     const isLoggedin=await myAccountPage.isMyAccountPageExists()
> 35 |     expect(isLoggedin).toBeTruthy();
     |                        ^ Error: expect(received).toBeTruthy()
  36 | 
  37 | })
```