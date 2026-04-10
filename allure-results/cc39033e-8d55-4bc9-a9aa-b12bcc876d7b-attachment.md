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
    - checking visibility of locator('.product-thumb').filter({ hasText: 'Macbook' }).first()

```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { ProductPage } from "../pages/LogoutPage"
  3   | 
  4   | 
  5   | export class SearchResultsPage {
  6   |     private readonly page: Page;
  7   | 
  8   |     // Locators using CSS selectors
  9   |     private readonly searchPageHeader: Locator;
  10  |     private readonly searchProducts: Locator;
  11  |     readonly productCard: Locator
  12  | 
  13  |     constructor(page: Page) {
  14  |         this.page = page;
  15  | 
  16  |         // Initialize locators with CSS selectors
  17  |         this.searchPageHeader = page.locator('#content h1');
  18  |         this.searchProducts = page.locator('h4>a');
  19  |         this.productCard = page.locator(".product-thumb")
  20  | 
  21  |     }
  22  | 
  23  |     /**
  24  |      * Verify if the search results page exists by checking the header text
  25  |      * @returns Promise<boolean> - true if the search results page exists
  26  |      */
  27  |     async isSearchResultsPageExists() {
  28  |         try {
  29  |             const headerText = await this.searchPageHeader.textContent();
  30  |             return headerText?.includes('Search -') ?? false;
  31  |         } catch (error) {
  32  |             return false;
  33  |         }
  34  |     }
  35  | 
  36  |     async selectProductdata(page: Page, productName: string) {
  37  | 
  38  |         const product = this.productCard.filter({ hasText: productName }).first();
  39  | 
> 40  |         if (await product.isVisible()) {
      |                           ^ Error: locator.isVisible: Target page, context or browser has been closed
  41  |             return true;
  42  | 
  43  |         } else {
  44  |             return false;
  45  |         }
  46  | 
  47  |     }
  48  | 
  49  |     async selectProductclick(page: Page, productName: string) {
  50  | 
  51  |         const product = this.productCard.filter({ hasText: productName }).first();
  52  | 
  53  |         if (product) {
  54  | 
  55  |             //await this.productCard.filter({hasText:productName}).click();
  56  |             await page.locator('h4 a').click();
  57  |             return new ProductPage(this.page)
  58  |         } else {
  59  |             return false;
  60  |         }
  61  | 
  62  |     }
  63  | 
  64  |     /**
  65  |      * Check if a product exists in the search results by its name
  66  |      * @param productName - The name of the product to search for
  67  |      * @returns Promise<boolean> - true if the product exists
  68  |      */
  69  |     async isProductExist(productName: string): Promise<boolean> {
  70  |         try {
  71  |             const count = await this.searchProducts.count();
  72  |             for (let i = 0; i < count; i++) {
  73  |                 const product = this.searchProducts.nth(i);
  74  |                 const title = await product.textContent();
  75  |                 if (title === productName) {
  76  |                     return true;
  77  |                 }
  78  |             }
  79  |         } catch (error) {
  80  |             console.log(`Error checking product existence: ${error}`);
  81  |         }
  82  |         return false;
  83  |     }
  84  | 
  85  |     /**
  86  |      * Select a product from the search results by its name
  87  |      * @param productName - The name of the product to select
  88  |      * @returns Promise<ProductPage> - ProductPage instance after selecting the product
  89  |      */
  90  |     async selectProduct(productName: string): Promise<ProductPage | null> {
  91  |         try {
  92  |             const count = await this.searchProducts.count();
  93  |             for (let i = 0; i < count; i++) {
  94  |                 const product = this.searchProducts.nth(i);
  95  |                 const title = await product.textContent();
  96  |                 if (title === productName) {
  97  |                     await product.click();
  98  |                     return new ProductPage(this.page);
  99  |                 }
  100 |             }
  101 |             console.log(`Product not found: ${productName}`);
  102 |         } catch (error) {
  103 |             console.log(`Error selecting product: ${error}`);
  104 |         }
  105 |         return null;
  106 |     }
  107 | 
  108 |     /**
  109 |      * Get count of products in search results
  110 |      * @returns Promise<number> - Number of products found
  111 |      */
  112 |     async getProductCount(): Promise<number> {
  113 |         return await this.searchProducts.count();
  114 |     }
  115 | }
```