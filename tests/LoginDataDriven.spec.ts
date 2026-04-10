import {test,expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import {LoginPage} from "../pages/LoginPage";
import {MyAccountPage} from "../pages/MyAccountPage"
import { TestConfig } from "../test.config";
import {dataProvider} from "../utils/dataProvider"
import logindata from "../testdata/logindata.json"
const jsonpath="testdata/logindata.json"
const csvpath="testdata/logindata.csv"
const csvTestData=dataProvider.getTestDataFromCSV(csvpath);
//let jsonTestData:dataProvider;
const jsonTestData=dataProvider.getTestDataFromJson(jsonpath)
//const data = Utility.getTestDataFromJson("testdata/logindata.json");
let config:TestConfig;
let homePage:HomePage;
let loginPage:LoginPage;
let myAccountPage:MyAccountPage;

const data=[{username:"testjoy2@pw.com",password:"abc123"},{username:"testjoyxyz@pw.com",password:"abc12322"}]

test.beforeEach("before each",async({page})=>{

   config=new TestConfig();
    await page.goto(config.appURL)
    homePage=new HomePage(page);
     loginPage=new LoginPage(page);
        myAccountPage=new MyAccountPage(page);
    

    
})

test.afterEach("after each",async({page})=>{

    await page.close();
})
for(const req of data)
{
    test(`DDT login with array for ${req.username}`,async({page})=>{

        await homePage.clickMyAccountLink();
        
   await homePage.clickLoginLink();
      const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
        expect(loginBtnVisibility).toBeTruthy();
   await loginPage.setemail(req.username);
   await loginPage.setpassword(req.password);
   await loginPage.clickLogin();


    })
}

for(const testdata of logindata)
{
    test(`DDT using json for ${testdata.testname}`,async({page})=>{

 await homePage.clickMyAccountLink();
        
   await homePage.clickLoginLink();
      const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
        expect(loginBtnVisibility).toBeTruthy();
   await loginPage.setemail(testdata.email);
   await loginPage.setpassword(testdata.password);
   await loginPage.clickLogin();

    })
}

for(const qadata of jsonTestData)
{
    test.only(`Login test with json data and path ${qadata.testname} @datadriven`,async({page})=>{
 await homePage.clickMyAccountLink();
  await homePage.clickLoginLink();
      const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
        expect(loginBtnVisibility).toBeTruthy();
   await loginPage.setemail(qadata.email);
   await loginPage.setpassword(qadata.password);
   await loginPage.clickLogin();

   if(qadata.expected.toLowerCase()==="success")
   {
    const isLoggedIn=await myAccountPage.isMyAccountPageExists();
    expect(isLoggedIn).toBeTruthy();
   }else{

    const errorMessage=await loginPage.getLoginErrorMessage()
    expect(errorMessage).toContain("Warning: No match for E-Mail Address and/or Password.")
   }


    })
}


for(const csvqadata of csvTestData)
{
    test.only(`Login test with csv data and path ${csvqadata.testname} @datadriven`,async({page})=>{
 await homePage.clickMyAccountLink();
  await homePage.clickLoginLink();
      const loginBtnVisibility=await loginPage.isLoginPageDisplayedOrNot()
        expect(loginBtnVisibility).toBeTruthy();
   await loginPage.setemail(csvqadata.email);
   await loginPage.setpassword(csvqadata.password);
   await loginPage.clickLogin();

   if(csvqadata.expected.toLowerCase()==="success")
   {
    const isLoggedIn=await myAccountPage.isMyAccountPageExists();
    expect(isLoggedIn).toBeTruthy();
   }else{

    const errorMessage=await loginPage.getLoginErrorMessage()
    expect(errorMessage).toContain("Warning: No match for E-Mail Address and/or Password.")
   }


    })
}