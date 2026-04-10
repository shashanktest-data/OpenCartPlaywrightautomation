# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: searchresults.spec.ts >> search results flow
- Location: tests\searchresults.spec.ts:28:5

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('.product-thumb').filter({ hasText: 'Macbox' }).first()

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
> 39  |        const product=await this.productCard.filter({hasText:productName}).first().textContent()
      |                                                                                   ^ Error: locator.textContent: Target page, context or browser has been closed
  40  |        
  41  | if(product===productName)
  42  | {
  43  |     return true;
  44  |     await this.productCard.filter({hasText:productName}).click();
  45  |     return new ProductPage(this.page)
  46  | }else
  47  | {
  48  |     return false;
  49  | }
  50  |        
  51  |     }
  52  | 
  53  |     /**
  54  |      * Check if a product exists in the search results by its name
  55  |      * @param productName - The name of the product to search for
  56  |      * @returns Promise<boolean> - true if the product exists
  57  |      */
  58  |     async isProductExist(productName: string): Promise<boolean> {
  59  |         try {
  60  |             const count = await this.searchProducts.count();
  61  |             for (let i = 0; i < count; i++) {
  62  |                 const product = this.searchProducts.nth(i);
  63  |                  const title = await product.textContent();
  64  |                  if (title === productName) {
  65  |                     return true;
  66  |                 }
  67  |             }
  68  |         } catch (error) {
  69  |             console.log(`Error checking product existence: ${error}`);
  70  |         }
  71  |         return false;
  72  |     }
  73  | 
  74  |     /**
  75  |      * Select a product from the search results by its name
  76  |      * @param productName - The name of the product to select
  77  |      * @returns Promise<ProductPage> - ProductPage instance after selecting the product
  78  |      */
  79  |     async selectProduct(productName: string): Promise<ProductPage | null> {
  80  |         try {
  81  |             const count = await this.searchProducts.count();
  82  |             for (let i = 0; i < count; i++) {
  83  |                 const product = this.searchProducts.nth(i);
  84  |                 const title = await product.textContent();
  85  |                 if (title === productName) {
  86  |                     await product.click();
  87  |                     return new ProductPage(this.page);
  88  |                 }
  89  |             }
  90  |             console.log(`Product not found: ${productName}`);
  91  |         } catch (error) {
  92  |             console.log(`Error selecting product: ${error}`);
  93  |         }
  94  |         return null;
  95  |     }
  96  | 
  97  |     /**
  98  |      * Get count of products in search results
  99  |      * @returns Promise<number> - Number of products found
  100 |      */
  101 |     async getProductCount(): Promise<number> {
  102 |         return await this.searchProducts.count();
  103 |     }
  104 | }
```