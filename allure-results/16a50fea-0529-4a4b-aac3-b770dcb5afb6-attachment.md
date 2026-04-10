# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> sanity positive login flow
- Location: tests\login.spec.ts:24:5

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('.col-sm-9 h2') resolved to 2 elements:
    1) <h2>New Customer</h2> aka getByRole('heading', { name: 'New Customer' })
    2) <h2>Returning Customer</h2> aka getByRole('heading', { name: 'Returning Customer' })

Call log:
    - checking visibility of locator('.col-sm-9 h2')

```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test";
  2  | import {LogoutPage} from "../pages/LogoutPage"
  3  | 
  4  | export class MyAccountPage{
  5  | 
  6  | 
  7  |     readonly page:Page;
  8  |     readonly myAccountMsgHeading:Locator
  9  |     readonly logOutLink:Locator
  10 |     
  11 | 
  12 |     constructor(page:Page)
  13 |     {
  14 | 
  15 |         this.page=page;
  16 |         this.myAccountMsgHeading=page.locator(".col-sm-9 h2")
  17 |         this.logOutLink=page.locator("text='Logout'").nth(0)
  18 |     }
  19 | 
  20 |     async isMyAccountPageExists()
  21 |     {
  22 | 
  23 |         try{
> 24 |             return await this.myAccountMsgHeading.isVisible();
     |                                                   ^ Error: locator.isVisible: Error: strict mode violation: locator('.col-sm-9 h2') resolved to 2 elements:
  25 |         }catch(error)
  26 |         {
  27 |             console.log(`my account heading not displayed ${error}`)
  28 |             throw error;
  29 |             return false;
  30 |             
  31 |         }
  32 |     }
  33 | 
  34 |     async clickLogOutLink()
  35 |     {
  36 | try{
  37 |         await this.logOutLink.click();
  38 |         return new LogoutPage(this.page)
  39 | }catch(error)
  40 | {
  41 |     console.log(`unable to click logout link ${error}`);
  42 |     throw error;
  43 | }
  44 | 
  45 |     }
  46 | }
```