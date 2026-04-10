import {test,expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { TestConfig } from "../test.config";
import { MyAccountPage } from "../pages/MyAccountPage";
let config:TestConfig;
let homePage:HomePage;
let loginPage:LoginPage;
let myAccountPage:MyAccountPage;
test.beforeEach("before each",async({page})=>{

  config=new TestConfig()
    await page.goto(config.appURL)
    homePage=new HomePage(page);
    loginPage=new LoginPage(page);
    myAccountPage=new MyAccountPage(page);
})

test.afterEach("after each",async({page})=>{

    await page.close();
})

test("sanity positive login flow @master @sanity @regression",async({page})=>{


    await homePage.clickMyAccountLink();
    await homePage.clickLoginLink();
    //await expect(page).toHaveURL(/login/)
    const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
    expect(loginBtnVisibility).toBeTruthy();
   // await loginPage.verifyLoginPageDisplayed();
    //await loginPage.setemail("testjoy2@pw.com")
    await loginPage.setemail(config.email)
   // await loginPage.setpassword("abc123");
   await loginPage.setpassword(config.password)
    await loginPage.clickLogin();
    //await loginPage.loginSuccess(config.email,config.password);
  
    const isLoggedin=await myAccountPage.isMyAccountPageExists()
    expect(isLoggedin).toBeTruthy();

})