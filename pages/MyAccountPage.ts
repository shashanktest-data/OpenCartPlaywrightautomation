import {Page,Locator} from "@playwright/test";
import {LogoutPage} from "../pages/LogoutPage"

export class MyAccountPage{


    readonly page:Page;
    readonly myAccountMsgHeading:Locator
    readonly logOutLink:Locator
    

    constructor(page:Page)
    {

        this.page=page;
        this.myAccountMsgHeading = page.locator("//h2[text()='My Account']");
        this.logOutLink=page.locator("//div[@class='list-group']//a[text()='Logout']")
    }

    async isMyAccountPageExists()
    {

        try{
            return await this.myAccountMsgHeading.isVisible();
        }catch(error)
        {
            console.log(`my account heading not displayed ${error}`)
           // throw error;
            return false;
            
        }
    }

    async clickLogOutLink()
    {
try{
        await this.logOutLink.click();
        return new LogoutPage(this.page)
}catch(error)
{
    console.log(`unable to click logout link ${error}`);
    throw error;
}

    }
}