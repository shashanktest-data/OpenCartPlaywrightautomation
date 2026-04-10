import {test,expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";

import { TestConfig } from "../test.config";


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
    
    searchResultsPage=new SearchResultsPage(page);
    productPage=new ProductPage(page)
})

test.afterEach("after each",async({page})=>{

    await page.close();
})

test("add product to cart @master @regression",async({page})=>{


await homePage.enterProductNameToSearchBox(config.productName);
searchResultsPage =await homePage.clickSearch();
const searchResultsPageVerification=await searchResultsPage.isSearchResultsPageExists()
expect(searchResultsPageVerification).toBeTruthy();

const isProductFound=await searchResultsPage.isProductExist(config.productName);
expect(isProductFound).toBeTruthy();

    productPage=await searchResultsPage.selectProduct(config.productName);
    await expect(productPage.btnAddToCart).toBeVisible();
   
    
    await productPage.setQuantity(config.productQuantity); 
    await productPage.addToCart();
   await expect(productPage.cnfMsg).toContainText(`Success: You have added ${config.productName}`);
   // expect(productPage.isConfirmationMessageVisible).toBeTruthy();




    

})