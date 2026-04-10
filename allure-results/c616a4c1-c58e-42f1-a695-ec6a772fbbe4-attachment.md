# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: endtoendtest.spec.ts >> end to end flow
- Location: tests\endtoendtest.spec.ts:16:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.alert.alert-success.alert-dismissible')
Expected pattern: /Success: You have added .* to your shopping cart!/
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.alert.alert-success.alert-dismissible')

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
      - generic [ref=e42]:
        - button " 2 item(s) - $1,204.00" [ref=e43] [cursor=pointer]:
          - generic [ref=e44]:
            - generic [ref=e45]: 
            - text: 2 item(s) - $1,204.00
        - text:   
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
    - generic [ref=e77]:
      - generic [ref=e78]:
        - list [ref=e79]:
          - listitem [ref=e80]:
            - link "MacBook" [ref=e81] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_1-500x500.jpg
              - img "MacBook" [ref=e82]
          - listitem [ref=e83]:
            - link "MacBook" [ref=e84] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_5-500x500.jpg
              - img "MacBook" [ref=e85]
          - listitem [ref=e86]:
            - link "MacBook" [ref=e87] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_4-500x500.jpg
              - img "MacBook" [ref=e88]
          - listitem [ref=e89]:
            - link "MacBook" [ref=e90] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_2-500x500.jpg
              - img "MacBook" [ref=e91]
          - listitem [ref=e92]:
            - link "MacBook" [ref=e93] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/image/cache/catalog/demo/macbook_3-500x500.jpg
              - img "MacBook" [ref=e94]
        - list [ref=e95]:
          - listitem [ref=e96]:
            - link "Description" [ref=e97]:
              - /url: "#tab-description"
          - listitem [ref=e98]:
            - link "Specification" [ref=e99] [cursor=pointer]:
              - /url: "#tab-specification"
          - listitem [ref=e100]:
            - link "Reviews (0)" [ref=e101] [cursor=pointer]:
              - /url: "#tab-review"
        - generic [ref=e102]:
          - generic [ref=e104]:
            - paragraph [ref=e105]: Intel Core 2 Duo processor
            - paragraph [ref=e106]: Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the new MacBook is the fastest ever.
            - paragraph [ref=e107]: 1GB memory, larger hard drives
            - paragraph [ref=e108]: The new MacBook now comes with 1GB of memory standard and larger hard drives for the entire line perfect for running more of your favorite applications and storing growing media collections.
            - paragraph [ref=e109]: Sleek, 1.08-inch-thin design
            - paragraph [ref=e110]: MacBook makes it easy to hit the road thanks to its tough polycarbonate case, built-in wireless technologies, and innovative MagSafe Power Adapter that releases automatically if someone accidentally trips on the cord.
            - paragraph [ref=e111]: Built-in iSight camera
            - paragraph [ref=e112]: Right out of the box, you can have a video chat with friends or family,2 record a video at your desk, or take fun pictures with Photo Booth
          - text: "* * *"
      - generic [ref=e113]:
        - generic [ref=e114]:
          - button "" [ref=e115] [cursor=pointer]:
            - generic [ref=e116]: 
          - button "" [ref=e117] [cursor=pointer]:
            - generic [ref=e118]: 
        - heading "MacBook" [level=1] [ref=e119]
        - list [ref=e120]:
          - listitem [ref=e121]:
            - text: "Brand:"
            - link "Apple" [ref=e122] [cursor=pointer]:
              - /url: https://tutorialsninja.com/demo/index.php?route=product/manufacturer/info&manufacturer_id=8
          - listitem [ref=e123]: Product Code:Product 16
          - listitem [ref=e124]: Reward Points:600
          - listitem [ref=e125]: Availability:Out Of Stock
        - list [ref=e126]:
          - listitem [ref=e127]:
            - heading "$602.00" [level=2] [ref=e128]
          - listitem [ref=e129]: Ex Tax:$500.00
        - generic [ref=e131]:
          - generic [ref=e132]: Qty
          - textbox "Qty" [ref=e133]: "2"
          - button "Add to Cart" [ref=e134] [cursor=pointer]
        - generic [ref=e135]:
          - paragraph [ref=e136]:
            - generic [ref=e138]: 
            - generic [ref=e140]: 
            - generic [ref=e142]: 
            - generic [ref=e144]: 
            - generic [ref=e146]: 
            - link "0 reviews" [ref=e147] [cursor=pointer]:
              - /url: ""
            - text: /
            - link "Write a review" [ref=e148] [cursor=pointer]:
              - /url: ""
          - separator [ref=e149]
  - contentinfo [ref=e150]:
    - generic [ref=e151]:
      - generic [ref=e152]:
        - generic [ref=e153]:
          - heading "Information" [level=5] [ref=e154]
          - list [ref=e155]:
            - listitem [ref=e156]:
              - link "About Us" [ref=e157] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=4
            - listitem [ref=e158]:
              - link "Delivery Information" [ref=e159] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=6
            - listitem [ref=e160]:
              - link "Privacy Policy" [ref=e161] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=3
            - listitem [ref=e162]:
              - link "Terms & Conditions" [ref=e163] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=5
        - generic [ref=e164]:
          - heading "Customer Service" [level=5] [ref=e165]
          - list [ref=e166]:
            - listitem [ref=e167]:
              - link "Contact Us" [ref=e168] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/contact
            - listitem [ref=e169]:
              - link "Returns" [ref=e170] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/return/add
            - listitem [ref=e171]:
              - link "Site Map" [ref=e172] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=information/sitemap
        - generic [ref=e173]:
          - heading "Extras" [level=5] [ref=e174]
          - list [ref=e175]:
            - listitem [ref=e176]:
              - link "Brands" [ref=e177] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=product/manufacturer
            - listitem [ref=e178]:
              - link "Gift Certificates" [ref=e179] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/voucher
            - listitem [ref=e180]:
              - link "Affiliate" [ref=e181] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=affiliate/login
            - listitem [ref=e182]:
              - link "Specials" [ref=e183] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=product/special
        - generic [ref=e184]:
          - heading "My Account" [level=5] [ref=e185]
          - list [ref=e186]:
            - listitem [ref=e187]:
              - link "My Account" [ref=e188] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/account
            - listitem [ref=e189]:
              - link "Order History" [ref=e190] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/order
            - listitem [ref=e191]:
              - link "Wish List" [ref=e192] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
            - listitem [ref=e193]:
              - link "Newsletter" [ref=e194] [cursor=pointer]:
                - /url: https://tutorialsninja.com/demo/index.php?route=account/newsletter
      - separator [ref=e195]
      - paragraph [ref=e196]:
        - text: Powered By
        - link "OpenCart" [ref=e197] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: Qafox.com © 2026
```

# Test source

```ts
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
  103 | //expect(await productPage.isConfirmationMessageVisible()).toBeTruthy();
> 104 | await expect(productPage.cnfMsg).toContainText(/Success: You have added .* to your shopping cart!/)
      |                                  ^ Error: expect(locator).toContainText(expected) failed
  105 | 
  106 | 
  107 | 
  108 | 
  109 | 
  110 | }
  111 | 
  112 | async function verifyShoppingCart(page:Page)
  113 | {
  114 | 
  115 | 
  116 | const productPage=new ProductPage(page);
  117 |   
  118 | await productPage.clickItemsToNavigateToCart();
  119 | const shoppingCartPage=await productPage.clickViewCart();
  120 | expect(await shoppingCartPage.getTotalPrice()).toContain(config.totalPrice)
  121 | 
  122 | 
  123 | 
  124 | 
  125 | 
  126 | }
```