# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginDataDriven.spec.ts >> DDT login for testjoyxyz@pw.com
- Location: tests\LoginDataDriven.spec.ts:30:9

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#input-email')

```

# Test source

```ts
  1  | import {Page,Locator,expect}from "@playwright/test";
  2  | export class LoginPage{
  3  | 
  4  | readonly page:Page;
  5  | readonly textEmailAddress:Locator;
  6  | readonly textPassword:Locator;
  7  | readonly loginBtn:Locator
  8  | readonly errorMsg:Locator
  9  | 
  10 | constructor(page:Page)
  11 | {
  12 | 
  13 |     this.page=page;
  14 |     this.textEmailAddress=page.locator("#input-email");
  15 |     this.textPassword=page.locator("#input-password");
  16 |     this.loginBtn=page.locator("[value='Login']")
  17 |     this.errorMsg=page.locator(".alert-dismissible")
  18 | }
  19 | 
  20 | // async loginSuccess(email:string,pwd:string)
  21 | // {
  22 | //     this.textEmailAddress.fill(email);
  23 | //     this.textPassword.fill(pwd);
  24 | //     this.loginBtn.click();
  25 | 
  26 | // }
  27 | 
  28 | async setemail(email:string)
  29 | {
> 30 |     await this.textEmailAddress.fill(email);
     |                                 ^ Error: locator.fill: Target page, context or browser has been closed
  31 | }
  32 | 
  33 | async setpassword(password:string)
  34 | {
  35 |     await this.textPassword.fill(password);
  36 | }
  37 | 
  38 | async clickLogin()
  39 | {
  40 |     await this.loginBtn.click()
  41 | }
  42 | 
  43 | 
  44 | 
  45 | async getLoginErrorMessage()
  46 | {
  47 | 
  48 |     return this.errorMsg.textContent();
  49 | }
  50 | 
  51 | async isLoginPageDisplayedOrNot()
  52 | {
  53 | 
  54 |    return await this.loginBtn.isVisible();
  55 | }
  56 | 
  57 | async verifyLoginPageDisplayed() {
  58 |     await expect(this.loginBtn).toBeVisible({timeout:10000});
  59 | }
  60 | 
  61 | }
```