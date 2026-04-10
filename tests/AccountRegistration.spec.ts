import {test,expect} from "@playwright/test"

import { RegistrationPage } from "../pages/RegistrationPage"
import { HomePage} from "../pages/HomePage"
import { randomDataGenerator } from "../utils/randomDataGenerator"
import { TestConfig } from "../test.config"
let homePage:HomePage;
let regsitrationPage:RegistrationPage;
let config:TestConfig;

test.beforeEach("before each",async({page})=>{
  config=new TestConfig();
    await page.goto(config.appURL);
homePage=new HomePage(page);
regsitrationPage=new RegistrationPage(page)

})

test.afterEach("after each",async({page})=>{
await page.close();
    
})

test("user registration test @master @sanity @regression",async({})=>{


  
    //const homePage=new HomePage(page);
    await homePage.isHomePageExists();
    //await expect(homePage.getHomePageHeading()).toBeVisible();
   await  homePage.clickMyAccountLink();
    await homePage.clickRegisterLink();
   // const regsitrationPage=new RegistrationPage(page)
   
    const password=randomDataGenerator.getPassword();
   // regsitrationPage.fillRegistrationForm(randomDataGenerator.getFirstName(),randomDataGenerator.getLastName(),randomDataGenerator.getEmail(),randomDataGenerator.getTelephone(),randomDataGenerator.getPassword(),password)
await regsitrationPage.setFirstName(randomDataGenerator.getFirstName());
await regsitrationPage.setLastName(randomDataGenerator.getLastName())
await regsitrationPage.setEmail(randomDataGenerator.getEmail())
await regsitrationPage.setTelephone(randomDataGenerator.getTelephone());
await regsitrationPage.setPassword(password);
await regsitrationPage.setConfirmPassword(password);
await regsitrationPage.acceptPolicy()
await regsitrationPage.clickContinue();
const confirmationMsg=await regsitrationPage.getconfirmationMsg();
expect(confirmationMsg).toContain("Your Account Has Been Created!")
})

test.skip("Verification of register account heading",async({page})=>{


    homePage.clickMyAccountLink();
    homePage.clickRegisterLink();
   //const registrationHeader= await regsitrationPage.getRegisterAccountHeaderVisibileOrNot();

  // expect(registrationHeader).toContain("Register Account")
})




