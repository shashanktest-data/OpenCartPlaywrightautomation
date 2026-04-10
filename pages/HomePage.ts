import {Page,Locator} from "@playwright/test"
import { SearchResultsPage } from "./SearchResultsPage";
import { RegistrationPage } from "./RegistrationPage";
export class HomePage{

readonly page:Page;
readonly myAccountLink:Locator;
readonly registerLink:Locator
readonly loginLink:Locator
readonly searchBox:Locator
readonly searchBtn:Locator
constructor(page:Page)
{
this.page=page;
this.myAccountLink=page.locator("//span[text()='My Account']")
this.registerLink=page.locator("text='Register'")
this.loginLink=page.locator("text='Login'")
this.searchBox=page.locator(".input-lg")
this.searchBtn=page.locator(".btn-default")

}

async isHomePageExists()
{

    let title=await this.page.title();
    if(title)
    {
        return true;
    }
    return false;
}
 async clickMyAccountLink()
 {
try{
    await this.myAccountLink.click();
}catch(error)
{
    console.log(`exception occured while clicking my account link :-${error}`)
    throw error;
}

 }

 async clickLoginLink()
 {
    try{
    await this.loginLink.click();
    }catch(error)
    {
        console.log(`exception occured while clicking login link: ${error}`)
        throw error;
    }
 }

 async clickRegisterLink()
 {
    try{
    await this.registerLink.click();
    return new RegistrationPage(this.page)
    }catch(error)
    {
        console.log(`exception occured while clicking register link: ${error}`)
        throw error;
    }
 }

 async enterProductNameToSearchBox(pName:string)
 {
    try{
     await this.searchBox.fill(pName);
    }catch(error)
    {
        console.log(`exception occured while entering productname to search box:${error}`)
        throw error;
    }
 }

 async clickSearch()
 {
    try{
    await this.searchBtn.click();
    return new SearchResultsPage(this.page);
    }catch(error)
    {
        console.log(`exception occured while clicking on search button: ${error}`)
        throw error;
    }
 }

 /**
 * Check if search box exists on home page
 * @returns Promise<boolean> - true if search box is visible
 */
async isSearchBoxVisible(): Promise<boolean> {
    return await this.searchBox.isVisible();
}



}