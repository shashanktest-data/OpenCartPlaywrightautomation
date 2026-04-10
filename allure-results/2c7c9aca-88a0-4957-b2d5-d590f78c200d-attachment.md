# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: searchresults.spec.ts >> search results flow
- Location: tests\searchresults.spec.ts:32:5

# Error details

```
Error: locator.isVisible: Target page, context or browser has been closed
Call log:
    - checking visibility of locator('.product-thumb').filter({ hasText: 'Macbox' }).first()

```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import {ProductPage} from "../pages/LogoutPage"
  3   | 
  4   | 
  5   | export class SearchResultsPage {
  6   |     private readonly page: Page;
  7   |     
  8   |     // Locators using CSS selectors
  9   |     private readonly searchPageHeader: Locator;
  10  |     private readonly searchProducts: Locator;
  11  |     readonly productCard:Locator
  12  |    
  13  |     constructor(page: Page) {
  14  |         this.page = page;
  15  |         
  16  |         // Initialize locators with CSS selectors
  17  |         this.searchPageHeader = page.locator('#content h1');
  18  |         this.searchProducts = page.locator('h4>a');
  19  |         this.productCard=page.locator(".product-thumb")
  20  |         
  21  |     }
  22  | 
  23  |     /**
  24  |      * Verify if the search results page exists by checking the header text
  25  |      * @returns Promise<boolean> - true if the search results page exists
  26  |      */
  27  |     async isSearchResultsPageExists()  {
  28  |         try {
  29  |             const headerText=await this.searchPageHeader.textContent();
  30  |             return headerText?.includes('Search -') ?? false;
  31  |         } catch (error) {
  32  |             return false;
  33  |         }
  34  |     }
  35  | 
  36  |     async selectProductAndClick(page:Page,productName:string)
  37  |     {
  38  | 
  39  |        const product=this.productCard.filter({hasText:productName}).first();
  40  |        
> 41  | if(await product.isVisible())
      |                  ^ Error: locator.isVisible: Target page, context or browser has been closed
  42  | {
  43  |     return true;
  44  |     //await this.productCard.filter({hasText:productName}).click();
  45  |     await product.locator('h4 a').click();
  46  |     return new ProductPage(this.page)
  47  | }else
  48  | {
  49  |     return false;
  50  | }
  51  |        
  52  |     }
  53  | 
  54  |     /**
  55  |      * Check if a product exists in the search results by its name
  56  |      * @param productName - The name of the product to search for
  57  |      * @returns Promise<boolean> - true if the product exists
  58  |      */
  59  |     async isProductExist(productName: string): Promise<boolean> {
  60  |         try {
  61  |             const count = await this.searchProducts.count();
  62  |             for (let i = 0; i < count; i++) {
  63  |                 const product = this.searchProducts.nth(i);
  64  |                  const title = await product.textContent();
  65  |                  if (title === productName) {
  66  |                     return true;
  67  |                 }
  68  |             }
  69  |         } catch (error) {
  70  |             console.log(`Error checking product existence: ${error}`);
  71  |         }
  72  |         return false;
  73  |     }
  74  | 
  75  |     /**
  76  |      * Select a product from the search results by its name
  77  |      * @param productName - The name of the product to select
  78  |      * @returns Promise<ProductPage> - ProductPage instance after selecting the product
  79  |      */
  80  |     async selectProduct(productName: string): Promise<ProductPage | null> {
  81  |         try {
  82  |             const count = await this.searchProducts.count();
  83  |             for (let i = 0; i < count; i++) {
  84  |                 const product = this.searchProducts.nth(i);
  85  |                 const title = await product.textContent();
  86  |                 if (title === productName) {
  87  |                     await product.click();
  88  |                     return new ProductPage(this.page);
  89  |                 }
  90  |             }
  91  |             console.log(`Product not found: ${productName}`);
  92  |         } catch (error) {
  93  |             console.log(`Error selecting product: ${error}`);
  94  |         }
  95  |         return null;
  96  |     }
  97  | 
  98  |     /**
  99  |      * Get count of products in search results
  100 |      * @returns Promise<number> - Number of products found
  101 |      */
  102 |     async getProductCount(): Promise<number> {
  103 |         return await this.searchProducts.count();
  104 |     }
  105 | }
```