# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginDataDriven.spec.ts >> Login test with json data and path invalid login @datadriven
- Location: tests\LoginDataDriven.spec.ts:70:10

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Warning: No match for E-Mail Address and/or Password."
Received string:    "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import { HomePage } from "../pages/HomePage";
  3  | import {LoginPage} from "../pages/LoginPage";
  4  | import {MyAccountPage} from "../pages/MyAccountPage"
  5  | import { TestConfig } from "../test.config";
  6  | import {dataProvider} from "../utils/dataProvider"
  7  | import logindata from "../testdata/logindata.json"
  8  | const jsonpath="testdata/logindata.json"
  9  | //let jsonTestData:dataProvider;
  10 | const jsonTestData=dataProvider.getTestDataFromJson(jsonpath)
  11 | //const data = Utility.getTestDataFromJson("testdata/logindata.json");
  12 | let config:TestConfig;
  13 | let homePage:HomePage;
  14 | let loginPage:LoginPage;
  15 | let myAccountPage:MyAccountPage;
  16 | 
  17 | const data=[{username:"testjoy2@pw.com",password:"abc123"},{username:"testjoyxyz@pw.com",password:"abc12322"}]
  18 | 
  19 | test.beforeEach("before each",async({page})=>{
  20 | 
  21 |    config=new TestConfig();
  22 |     await page.goto(config.appURL)
  23 |     homePage=new HomePage(page);
  24 |      loginPage=new LoginPage(page);
  25 |         myAccountPage=new MyAccountPage(page);
  26 |     
  27 | 
  28 |     
  29 | })
  30 | 
  31 | test.afterEach("after each",async({page})=>{
  32 | 
  33 |     await page.close();
  34 | })
  35 | for(const req of data)
  36 | {
  37 |     test(`DDT login with array for ${req.username}`,async({page})=>{
  38 | 
  39 |         await homePage.clickMyAccountLink();
  40 |         
  41 |    await homePage.clickLoginLink();
  42 |       const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
  43 |         expect(loginBtnVisibility).toBeTruthy();
  44 |    await loginPage.setemail(req.username);
  45 |    await loginPage.setpassword(req.password);
  46 |    await loginPage.clickLogin();
  47 | 
  48 | 
  49 |     })
  50 | }
  51 | 
  52 | for(const testdata of logindata)
  53 | {
  54 |     test(`DDT using json for ${testdata.testname}`,async({page})=>{
  55 | 
  56 |  await homePage.clickMyAccountLink();
  57 |         
  58 |    await homePage.clickLoginLink();
  59 |       const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
  60 |         expect(loginBtnVisibility).toBeTruthy();
  61 |    await loginPage.setemail(testdata.email);
  62 |    await loginPage.setpassword(testdata.password);
  63 |    await loginPage.clickLogin();
  64 | 
  65 |     })
  66 | }
  67 | 
  68 | for(const qadata of jsonTestData)
  69 | {
  70 |     test.only(`Login test with json data and path ${qadata.testname} @datadriven`,async({page})=>{
  71 |  await homePage.clickMyAccountLink();
  72 |   await homePage.clickLoginLink();
  73 |       const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
  74 |         expect(loginBtnVisibility).toBeTruthy();
  75 |    await loginPage.setemail(qadata.email);
  76 |    await loginPage.setpassword(qadata.password);
  77 |    await loginPage.clickLogin();
  78 | 
  79 |    if(qadata.expected.toLowerCase()==="success")
  80 |    {
  81 |     const isLoggedIn=await myAccountPage.isMyAccountPageExists();
  82 |     expect(isLoggedIn).toBeTruthy();
  83 |    }else{
  84 | 
  85 |     const errorMessage=await loginPage.getLoginErrorMessage()
> 86 |     expect(errorMessage).toContain("Warning: No match for E-Mail Address and/or Password.")
     |                          ^ Error: expect(received).toContain(expected) // indexOf
  87 |    }
  88 | 
  89 | 
  90 |     })
  91 | }
```