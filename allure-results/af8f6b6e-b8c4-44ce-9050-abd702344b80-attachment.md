# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: endtoendtest.spec.ts >> end to end flow
- Location: tests\endtoendtest.spec.ts:16:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - button "$ Currency " [ref=e7] [cursor=pointer]:
        - strong [ref=e8]: $
        - text: Currency
        - generic [ref=e9]: 
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "" [ref=e13] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo/index.php?route=information/contact
            - generic [ref=e14]: 
          - text: "123456789"
        - listitem [ref=e15]:
          - link " My Account" [ref=e16] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo/index.php?route=account/account
            - generic [ref=e17]: 
            - text: My Account
        - listitem [ref=e19]:
          - link " Wish List (0)" [ref=e20] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
            - generic [ref=e21]: 
            - text: Wish List (0)
        - listitem [ref=e22]:
          - link " Shopping Cart" [ref=e23] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo/index.php?route=checkout/cart
            - generic [ref=e24]: 
            - text: Shopping Cart
        - listitem [ref=e25]:
          - link " Checkout" [ref=e26] [cursor=pointer]:
            - /url: https://tutorialsninja.com/demo/index.php?route=checkout/checkout
            - generic [ref=e27]: 
            - text: Checkout
  - banner [ref=e28]:
    - generic [ref=e30]:
      - heading "Qafox.com" [level=1] [ref=e33]:
        - link "Qafox.com" [ref=e34] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=common/home
      - generic [ref=e36]:
        - textbox "Search" [ref=e37]: Macbook
        - button "" [ref=e39] [cursor=pointer]:
          - generic [ref=e40]: 
      - button " 2 item(s) - $1,204.00" [ref=e43] [cursor=pointer]:
        - generic [ref=e44]:
          - generic [ref=e45]: 
          - text: 2 item(s) - $1,204.00
  - navigation [ref=e47]:
    - generic: 
    - list [ref=e49]:
      - listitem [ref=e50]:
        - link "Desktops" [ref=e51] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=20
      - listitem [ref=e52]:
        - link "Laptops & Notebooks" [ref=e53] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=18
      - listitem [ref=e54]:
        - link "Components" [ref=e55] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=25
      - listitem [ref=e56]:
        - link "Tablets" [ref=e57] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=57
      - listitem [ref=e58]:
        - link "Software" [ref=e59] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=17
      - listitem [ref=e60]:
        - link "Phones & PDAs" [ref=e61] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=24
      - listitem [ref=e62]:
        - link "Cameras" [ref=e63] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=33
      - listitem [ref=e64]:
        - link "MP3 Players" [ref=e65] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=34
  - generic [ref=e66]:
    - list [ref=e67]:
      - listitem [ref=e68]:
        - link "" [ref=e69] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=common/home
          - generic [ref=e70]: 
      - listitem [ref=e71]:
        - link "Search" [ref=e72] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/search&search=Macbook
      - listitem [ref=e73]:
        - link "MacBook" [ref=e74] [cursor=pointer]:
          - /url: https://tutorialsninja.com/demo/index.php?route=product/product&search=Macbook&product_id=43
    - generic [ref=e75]:
      - text: "Success: You have added"
      - link "MacBook" [ref=e76] [cursor=pointer]:
        - /url: https://tutorialsninja.com/demo/index.php?route=product/product&product_id=43
      - text: to your
      - link "shopping cart" [ref=e77] [cursor=pointer]:
        - /url: https://tutorialsninja.com/demo/index.php?route=checkout/cart
      - text: "!"
      - button "×" [ref=e78] [cursor=pointer]
    - generic [ref=e81]:
      - generic [ref=e82]:
        - list [ref=e83]:
          - listitem [ref=e84]:
            - link "MacBook" [ref=e85] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_1-500x500.jpg
              - img "MacBook" [ref=e86]
          - listitem [ref=e87]:
            - link "MacBook" [ref=e88] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_5-500x500.jpg
              - img "MacBook" [ref=e89]
          - listitem [ref=e90]:
            - link "MacBook" [ref=e91] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_4-500x500.jpg
              - img "MacBook" [ref=e92]
          - listitem [ref=e93]:
            - link "MacBook" [ref=e94] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_2-500x500.jpg
              - img "MacBook" [ref=e95]
          - listitem [ref=e96]:
            - link "MacBook" [ref=e97] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_3-500x500.jpg
              - img "MacBook" [ref=e98]
        - list [ref=e99]:
          - listitem [ref=e100]:
            - link "Description" [ref=e101]:
              - /url: "#tab-description"
          - listitem [ref=e102]:
            - link "Specification" [ref=e103] [cursor=pointer]:
              - /url: "#tab-specification"
          - listitem [ref=e104]:
            - link "Reviews (0)" [ref=e105] [cursor=pointer]:
              - /url: "#tab-review"
        - generic [ref=e106]:
          - generic [ref=e108]:
            - paragraph [ref=e109]: Intel Core 2 Duo processor
            - paragraph [ref=e110]: Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the new MacBook is the fastest ever.
            - paragraph [ref=e111]: 1GB memory, larger hard drives
            - paragraph [ref=e112]: The new MacBook now comes with 1GB of memory standard and larger hard drives for the entire line perfect for running more of your favorite applications and storing growing media collections.
            - paragraph [ref=e113]: Sleek, 1.08-inch-thin design
            - paragraph [ref=e114]: MacBook makes it easy to hit the road thanks to its tough polycarbonate case, built-in wireless technologies, and innovative MagSafe Power Adapter that releases automatically if someone accidentally trips on the cord.
            - paragraph [ref=e115]: Built-in iSight camera
            - paragraph [ref=e116]: Right out of the box, you can have a video chat with friends or family,2 record a video at your desk, or take fun pictures with Photo Booth
          - text: "* * *"
      - generic [ref=e117]:
        - generic [ref=e118]:
          - button "" [ref=e119] [cursor=pointer]:
            - generic [ref=e120]: 
          - button "" [ref=e121] [cursor=pointer]:
            - generic [ref=e122]: 
        - heading "MacBook" [level=1] [ref=e123]
        - list [ref=e124]:
          - listitem [ref=e125]:
            - text: "Brand:"
            - link "Apple" [ref=e126] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/index.php?route=product/manufacturer/info&manufacturer_id=8
          - listitem [ref=e127]: Product Code:Product 16
          - listitem [ref=e128]: Reward Points:600
          - listitem [ref=e129]: Availability:Out Of Stock
        - list [ref=e130]:
          - listitem [ref=e131]:
            - heading "$602.00" [level=2] [ref=e132]
          - listitem [ref=e133]: Ex Tax:$500.00
        - generic [ref=e135]:
          - generic [ref=e136]: Qty
          - textbox "Qty" [ref=e137]: "2"
          - button "Add to Cart" [ref=e138] [cursor=pointer]
        - generic [ref=e139]:
          - paragraph [ref=e140]:
            - generic [ref=e142]: 
            - generic [ref=e144]: 
            - generic [ref=e146]: 
            - generic [ref=e148]: 
            - generic [ref=e150]: 
            - link "0 reviews" [ref=e151] [cursor=pointer]:
              - /url: ""
            - text: /
            - link "Write a review" [ref=e152] [cursor=pointer]:
              - /url: ""
          - separator [ref=e153]
  - contentinfo [ref=e154]:
    - generic [ref=e155]:
      - generic [ref=e156]:
        - generic [ref=e157]:
          - heading "Information" [level=5] [ref=e158]
          - list [ref=e159]:
            - listitem [ref=e160]:
              - link "About Us" [ref=e161] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=4
            - listitem [ref=e162]:
              - link "Delivery Information" [ref=e163] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=6
            - listitem [ref=e164]:
              - link "Privacy Policy" [ref=e165] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=3
            - listitem [ref=e166]:
              - link "Terms & Conditions" [ref=e167] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=5
        - generic [ref=e168]:
          - heading "Customer Service" [level=5] [ref=e169]
          - list [ref=e170]:
            - listitem [ref=e171]:
              - link "Contact Us" [ref=e172] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/contact
            - listitem [ref=e173]:
              - link "Returns" [ref=e174] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/return/add
            - listitem [ref=e175]:
              - link "Site Map" [ref=e176] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/sitemap
        - generic [ref=e177]:
          - heading "Extras" [level=5] [ref=e178]
          - list [ref=e179]:
            - listitem [ref=e180]:
              - link "Brands" [ref=e181] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=product/manufacturer
            - listitem [ref=e182]:
              - link "Gift Certificates" [ref=e183] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/voucher
            - listitem [ref=e184]:
              - link "Affiliate" [ref=e185] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=affiliate/login
            - listitem [ref=e186]:
              - link "Specials" [ref=e187] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=product/special
        - generic [ref=e188]:
          - heading "My Account" [level=5] [ref=e189]
          - list [ref=e190]:
            - listitem [ref=e191]:
              - link "My Account" [ref=e192] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/account
            - listitem [ref=e193]:
              - link "Order History" [ref=e194] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/order
            - listitem [ref=e195]:
              - link "Wish List" [ref=e196] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
            - listitem [ref=e197]:
              - link "Newsletter" [ref=e198] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/newsletter
      - separator [ref=e199]
      - paragraph [ref=e200]:
        - text: Powered By
        - link "OpenCart" [ref=e201] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: Qafox.com © 2026
```

# Test source

```ts
  3   | import { RegistrationPage } from "../pages/RegistrationPage";
  4   | import { MyAccountPage } from "../pages/MyAccountPage";
  5   | import { LoginPage } from "../pages/LoginPage";
  6   | import { LogoutPage } from "../pages/LogoutPage";
  7   | import { SearchResultsPage } from "../pages/SearchResultsPage";
  8   | import { ProductPage } from "../pages/ProductPage";
  9   | import { ShoppingCartPage } from "../pages/ShoppingCartPage";
  10  | import { CheckoutPage } from "../pages/CheckoutPage";
  11  | import { TestConfig } from "../test.config";
  12  | import { randomDataGenerator } from "../utils/randomDataGenerator";
  13  | let config:TestConfig;
  14  | let registrationPage:RegistrationPage;
  15  | let homePage:HomePage;
  16  | test("end to end flow",async({page})=>{
  17  | 
  18  | 
  19  |     config =new TestConfig();
  20  |    await page.goto(config.appURL)
  21  |    let registeredEmail:string=await userRegistration(page);
  22  |    console.log("registration ins completed")
  23  | 
  24  |    await logout(page);
  25  |     console.log("logout after registration is done ")
  26  |     await loginprocess(page,registeredEmail)
  27  | 
  28  |       console.log("login with the registered email ")
  29  | 
  30  |       await addProductToCart(page);
  31  |       console.log("after login add product to cart");
  32  | 
  33  |       await verifyShoppingCart(page);
  34  | 
  35  | 
  36  | })
  37  | 
  38  | //user registration
  39  | 
  40  | async function userRegistration(page:Page)
  41  | {
  42  |    // const password=randomDataGenerator.getPassword();
  43  |    let email=randomDataGenerator.getEmail();
  44  | homePage=new HomePage(page);
  45  | await homePage.clickMyAccountLink();
  46  | registrationPage =await homePage.clickRegisterLink();
  47  | await registrationPage.setFirstName(randomDataGenerator.getFirstName());
  48  | await registrationPage.setLastName(randomDataGenerator.getLastName())
  49  | await registrationPage.setEmail(email)
  50  | await registrationPage.setTelephone(randomDataGenerator.getTelephone());
  51  | await registrationPage.setPassword("test123");
  52  | await registrationPage.setConfirmPassword("test123");
  53  | await registrationPage.acceptPolicy()
  54  | await registrationPage.clickContinue();
  55  | const confirmationMsg=await registrationPage.getconfirmationMsg();
  56  | expect(confirmationMsg).toContain("Your Account Has Been Created!")
  57  | return email; //return the email for later use in login
  58  | 
  59  | }
  60  | //function to logout the current user
  61  | async function logout(page:Page)
  62  | {
  63  | const myAccountPage=new MyAccountPage(page);
  64  | 
  65  | const logoutPage=await myAccountPage.clickLogOutLink();
  66  | const homePage=await logoutPage.clickContinue();
  67  | expect(homePage.isHomePageExists()).toBeTruthy()
  68  | }
  69  | 
  70  | //function to login a registered user
  71  | 
  72  | async function loginprocess(page:Page,email:string)
  73  | {
  74  |     homePage=new HomePage(page);
  75  | await homePage.clickMyAccountLink();
  76  | await homePage.clickLoginLink();
  77  | const loginPage=new LoginPage(page);
  78  | await loginPage.setemail(email);
  79  | await loginPage.setpassword("test123");
  80  | await loginPage.clickLogin();
  81  | const myAccountPage=new MyAccountPage(page);
  82  | const isMyAccountHeadingVisibleOrNot=await myAccountPage.isMyAccountPageExists();
  83  | expect(isMyAccountHeadingVisibleOrNot).toBeTruthy();
  84  | 
  85  | 
  86  | 
  87  | }
  88  | 
  89  | 
  90  | async function addProductToCart(page:Page)
  91  | {
  92  |     homePage=new HomePage(page);
  93  | await homePage.isSearchBoxVisible();
  94  | await homePage.enterProductNameToSearchBox(config.productName);
  95  | await homePage.clickSearch();
  96  | const searchResultsPage=new SearchResultsPage(page);
  97  | await searchResultsPage.isProductExist(config.productName);
  98  | await searchResultsPage.selectProduct(config.productName);
  99  | 
  100 | const productPage=new ProductPage(page);
  101 | await productPage.setQuantity(config.productQuantity);
  102 | await productPage.addToCart();
> 103 | expect(await productPage.isConfirmationMessageVisible()).toBeTruthy();
      |                                                          ^ Error: expect(received).toBeTruthy()
  104 | 
  105 | 
  106 | 
  107 | 
  108 | 
  109 | }
  110 | 
  111 | async function verifyShoppingCart(page:Page)
  112 | {
  113 | 
  114 | 
  115 | const productPage=new ProductPage(page);
  116 |   
  117 | await productPage.clickItemsToNavigateToCart();
  118 | const shoppingCartPage=await productPage.clickViewCart();
  119 | expect(await shoppingCartPage.getTotalPrice()).toContain(config.totalPrice)
  120 | 
  121 | 
  122 | 
  123 | 
  124 | 
  125 | }
```