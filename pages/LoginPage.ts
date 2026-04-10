import {Page,Locator,expect}from "@playwright/test";
export class LoginPage{

readonly page:Page;
readonly textEmailAddress:Locator;
readonly textPassword:Locator;
readonly loginBtn:Locator
readonly errorMsg:Locator

constructor(page:Page)
{

    this.page=page;
    this.textEmailAddress=page.locator("#input-email");
    this.textPassword=page.locator("#input-password");
    this.loginBtn=page.locator("[value='Login']")
    this.errorMsg=page.locator(".alert-dismissible")
}

// async loginSuccess(email:string,pwd:string)
// {
//     this.textEmailAddress.fill(email);
//     this.textPassword.fill(pwd);
//     this.loginBtn.click();

// }

async setemail(email:string)
{
    await this.textEmailAddress.fill(email);
}

async setpassword(password:string)
{
    await this.textPassword.fill(password);
}

async clickLogin()
{
    await this.loginBtn.click()
}



async getLoginErrorMessage()
{

    return await this.errorMsg.textContent();
}

async isLoginPageDisplayedOrNot()
{

   return await this.loginBtn.isVisible();
}

async verifyLoginPageDisplayed() {
    await expect(this.loginBtn).toBeVisible({timeout:10000});
}

}