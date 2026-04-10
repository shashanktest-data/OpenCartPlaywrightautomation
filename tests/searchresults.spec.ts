import {test,expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { TestConfig } from "../test.config";
import { MyAccountPage } from "../pages/MyAccountPage";
import { LogoutPage } from "../pages/LogoutPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import {ProductPage} from "../pages/ProductPage"
let config:TestConfig;
let homePage:HomePage;

let searchResultsPage:SearchResultsPage
let productPage:ProductPage;
test.beforeEach("before each",async({page})=>{

  config=new TestConfig()
    await page.goto(config.appURL)
    homePage=new HomePage(page);
    //loginPage=new LoginPage(page);
   // myAccountPage=new MyAccountPage(page);
    searchResultsPage=new SearchResultsPage(page);
    productPage=new ProductPage(page)
})

test.afterEach("after each",async({page})=>{

    await page.close();
})

test("product search test",async({})=>{


await homePage.enterProductNameToSearchBox(config.productName);
const searchResultsPage =await homePage.clickSearch();
const searchResultsPageVerification=await searchResultsPage.isSearchResultsPageExists()
expect(searchResultsPageVerification).toBeTruthy();

const isProductFound=await searchResultsPage.isProductExist(config.productName);
expect(isProductFound).toBeTruthy();


    

})