# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addtocart.spec.ts >> add product to cart @master @regression
- Location: tests\addtocart.spec.ts:29:5

# Error details

```
TypeError: Cannot read properties of null (reading 'setQuantity')
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import { HomePage } from "../pages/HomePage";
  3  | 
  4  | import { TestConfig } from "../test.config";
  5  | 
  6  | 
  7  | import { SearchResultsPage } from "../pages/SearchResultsPage";
  8  | import {ProductPage} from "../pages/ProductPage"
  9  | let config:TestConfig;
  10 | let homePage:HomePage;
  11 | 
  12 | let searchResultsPage:SearchResultsPage
  13 | let productPage:ProductPage;
  14 | test.beforeEach("before each",async({page})=>{
  15 | 
  16 |   config=new TestConfig()
  17 |     await page.goto(config.appURL)
  18 |     homePage=new HomePage(page);
  19 |     
  20 |     searchResultsPage=new SearchResultsPage(page);
  21 |     productPage=new ProductPage(page)
  22 | })
  23 | 
  24 | test.afterEach("after each",async({page})=>{
  25 | 
  26 |     await page.close();
  27 | })
  28 | 
  29 | test("add product to cart @master @regression",async({})=>{
  30 | 
  31 | 
  32 | await homePage.enterProductNameToSearchBox(config.productName);
  33 | const searchResultsPage =await homePage.clickSearch();
  34 | const searchResultsPageVerification=await searchResultsPage.isSearchResultsPageExists()
  35 | expect(searchResultsPageVerification).toBeTruthy();
  36 | 
  37 | const isProductFound=await searchResultsPage.isProductExist(config.productName);
  38 | expect(isProductFound).toBeTruthy();
  39 | if(isProductFound)
  40 | {
  41 |     const productPage=await searchResultsPage.selectProduct(config.productName);
  42 |     
> 43 |     await productPage.setQuantity(config.productQuantity); 
     |                       ^ TypeError: Cannot read properties of null (reading 'setQuantity')
  44 |     await productPage.addToCart();
  45 | 
  46 | }
  47 | 
  48 | 
  49 |     
  50 | 
  51 | })
```