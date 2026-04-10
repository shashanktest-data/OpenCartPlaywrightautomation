import {test,expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { TestConfig } from "../test.config";
import { MyAccountPage } from "../pages/MyAccountPage";
import { LogoutPage } from "../pages/LogoutPage";
let config:TestConfig;
let homePage:HomePage;
let loginPage:LoginPage;
let myAccountPage:MyAccountPage;
let logoutPage:LogoutPage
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

test("logout flow",async({})=>{

await homePage.clickMyAccountLink();
    await homePage.clickLoginLink();
    //await expect(page).toHaveURL(/login/)
    const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
    expect(loginBtnVisibility).toBeTruthy();
   // await loginPage.verifyLoginPageDisplayed();
  
    await loginPage.setemail(config.email)

   await loginPage.setpassword(config.password)
    await loginPage.clickLogin();
 
  
    const isLoggedin=await myAccountPage.isMyAccountPageExists()
    expect(isLoggedin).toBeTruthy();

   logoutPage= await myAccountPage.clickLogOutLink();
   expect(await logoutPage.isContineButtonVisible()).toBe(true);

   homePage=await logoutPage.clickContinue();
   expect(await homePage.isHomePageExists()).toBe(true)

})