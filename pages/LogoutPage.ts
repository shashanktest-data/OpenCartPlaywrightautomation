import {Page,Locator} from "@playwright/test";
import {HomePage} from "../pages/HomePage"
export class LogoutPage{
    readonly page:Page;
    readonly btnContinue:Locator

    constructor(page:Page)
    {
        this.page=page;
        this.btnContinue=page.locator(".btn-primary")
    }

    async isContineButtonVisible()
    {

        return await this.btnContinue.isVisible();
    }

    async clickContinue()
    {
        await this.btnContinue.click();
        return new HomePage(this.page)
    }
}