import {test,expect,Page} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { MyAccountPage } from "../pages/MyAccountPage";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { ProductPage } from "../pages/ProductPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { TestConfig } from "../test.config";
import { randomDataGenerator } from "../utils/randomDataGenerator";
let config:TestConfig;
let registrationPage:RegistrationPage;
let homePage:HomePage;
test("end to end flow",async({page})=>{


    config =new TestConfig();
   await page.goto(config.appURL)
   let registeredEmail:string=await userRegistration(page);
   console.log("registration ins completed")

   await logout(page);
    console.log("logout after registration is done ")
    await loginprocess(page,registeredEmail)

      console.log("login with the registered email ")

      await addProductToCart(page);
      console.log("after login add product to cart");

      await verifyShoppingCart(page);


})

//user registration

async function userRegistration(page:Page)
{
   // const password=randomDataGenerator.getPassword();
   let email=randomDataGenerator.getEmail();
homePage=new HomePage(page);
await homePage.clickMyAccountLink();
registrationPage =await homePage.clickRegisterLink();
await registrationPage.setFirstName(randomDataGenerator.getFirstName());
await registrationPage.setLastName(randomDataGenerator.getLastName())
await registrationPage.setEmail(email)
await registrationPage.setTelephone(randomDataGenerator.getTelephone());
await registrationPage.setPassword("test123");
await registrationPage.setConfirmPassword("test123");
await registrationPage.acceptPolicy()
await registrationPage.clickContinue();
const confirmationMsg=await registrationPage.getconfirmationMsg();
expect(confirmationMsg).toContain("Your Account Has Been Created!")
return email; //return the email for later use in login

}
//function to logout the current user
async function logout(page:Page)
{
const myAccountPage=new MyAccountPage(page);

const logoutPage=await myAccountPage.clickLogOutLink();
const homePage=await logoutPage.clickContinue();
expect(homePage.isHomePageExists()).toBeTruthy()
}

//function to login a registered user

async function loginprocess(page:Page,email:string)
{
    homePage=new HomePage(page);
await homePage.clickMyAccountLink();
await homePage.clickLoginLink();
const loginPage=new LoginPage(page);
await loginPage.setemail(email);
await loginPage.setpassword("test123");
await loginPage.clickLogin();
const myAccountPage=new MyAccountPage(page);
const isMyAccountHeadingVisibleOrNot=await myAccountPage.isMyAccountPageExists();
expect(isMyAccountHeadingVisibleOrNot).toBeTruthy();



}


async function addProductToCart(page:Page)
{
    homePage=new HomePage(page);
await homePage.isSearchBoxVisible();
await homePage.enterProductNameToSearchBox(config.productName);
await homePage.clickSearch();
const searchResultsPage=new SearchResultsPage(page);
await searchResultsPage.isProductExist(config.productName);
await searchResultsPage.selectProduct(config.productName);

const productPage=new ProductPage(page);
await productPage.setQuantity(config.productQuantity);
await productPage.addToCart();
expect(productPage.isConfirmationMessageVisible()).toBeTruthy();
//await expect(productPage.cnfMsg).toContainText(/Success: You have added .* to your shopping cart!/)
//await productPage.isConfirmationMessageVisibleafterdelay();





}

async function verifyShoppingCart(page:Page)
{


const productPage=new ProductPage(page);
  
await productPage.clickItemsToNavigateToCart();
const shoppingCartPage=await productPage.clickViewCart();
expect(await shoppingCartPage.getTotalPrice()).toContain(config.totalPrice)





}