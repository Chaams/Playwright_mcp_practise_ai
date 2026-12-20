# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/end-to-end-shopping.spec.ts >> End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web
- Location: tests/web/end-to-end-shopping.spec.ts:10:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f9e1]:
  - navigation [ref=f9e2]:
    - generic [ref=f9e4]:
      - list [ref=f9e6]:
        - listitem [ref=f9e7]:
          - button [ref=f9e10] [cursor=pointer]:
            - strong [ref=f9e11]: $
            - text: Currency
        - listitem
      - list [ref=f9e14]:
        - listitem [ref=f9e15]:
          - link "123456789" [ref=f9e16] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
        - listitem [ref=f9e18]:
          - button "My Account" [ref=f9e20] [cursor=pointer]
        - listitem [ref=f9e23]:
          - link "Wish List (0)" [ref=f9e24] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
        - listitem [ref=f9e26]:
          - link "Shopping Cart" [ref=f9e27] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f9e29]:
          - link "Checkout" [ref=f9e30] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f9e32]:
    - generic [ref=f9e34]:
      - link [ref=f9e37] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f9e38]
      - generic [ref=f9e40]:
        - textbox "Search" [ref=f9e41]
        - button [ref=f9e42] [cursor=pointer]
      - button "1 item(s) - $602.00" [ref=f9e46] [cursor=pointer]
  - main [ref=f9e48]:
    - navigation [ref=f9e50]:
      - list [ref=f9e52]:
        - listitem [ref=f9e53]:
          - link "Desktops" [ref=f9e54] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f9e55]:
          - link "Laptops & Notebooks" [ref=f9e56] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f9e57]:
          - link "Components" [ref=f9e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f9e59]:
          - link "Tablets" [ref=f9e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f9e61]:
          - link "Software" [ref=f9e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f9e63]:
          - link "Phones & PDAs" [ref=f9e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f9e65]:
          - link "Cameras" [ref=f9e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f9e67]:
          - link "MP3 Players" [ref=f9e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f9e69]:
      - list [ref=f9e70]:
        - listitem [ref=f9e71]:
          - link [ref=f9e72] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f9e74]:
          - link "Shopping Cart" [ref=f9e75] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
      - generic [ref=f9e78]:
        - heading "Shopping Cart (0.00kg)" [level=1] [ref=f9e79]
        - table [ref=f9e81]:
          - rowgroup [ref=f9e82]:
            - row [ref=f9e83]:
              - columnheader "Image" [ref=f9e84]
              - columnheader "Product" [ref=f9e85]
              - columnheader "Quantity" [ref=f9e86]
              - columnheader "Unit Price" [ref=f9e87]
              - columnheader "Total" [ref=f9e88]
          - rowgroup [ref=f9e89]:
            - row [ref=f9e90]:
              - cell [ref=f9e91]:
                - link [ref=f9e92] [cursor=pointer]:
                  - /url: index.php?route=product/product&language=en-gb&product_id=43
                  - img "MacBook" [ref=f9e93]
              - cell [ref=f9e94]:
                - link "MacBook" [ref=f9e95] [cursor=pointer]:
                  - /url: index.php?route=product/product&language=en-gb&product_id=43
                - list [ref=f9e96]:
                  - listitem [ref=f9e97]: "- Model: Product 16"
                  - listitem [ref=f9e98]: "- Reward Points: 600"
              - cell [ref=f9e99]:
                - generic [ref=f9e101]:
                  - textbox [ref=f9e102]: "1"
                  - button "Update" [ref=f9e103] [cursor=pointer]
                  - link "Remove" [ref=f9e105] [cursor=pointer]:
                    - /url: index.php?route=checkout/cart.remove&language=en-gb&key=1
              - cell "$602.00" [ref=f9e107]
              - cell "$602.00" [ref=f9e108]
          - rowgroup [ref=f9e109]:
            - row [ref=f9e110]:
              - cell [ref=f9e111]:
                - strong [ref=f9e112]: Sub-Total
              - cell "$500.00" [ref=f9e113]
            - row [ref=f9e114]:
              - cell [ref=f9e115]:
                - strong [ref=f9e116]: Eco Tax (-2.00)
              - cell "$2.00" [ref=f9e117]
            - row [ref=f9e118]:
              - cell [ref=f9e119]:
                - strong [ref=f9e120]: VAT (20%)
              - cell "$100.00" [ref=f9e121]
            - row [ref=f9e122]:
              - cell [ref=f9e123]:
                - strong [ref=f9e124]: Total
              - cell "$602.00" [ref=f9e125]
        - heading "What would you like to do next?" [level=2] [ref=f9e126]
        - paragraph [ref=f9e127]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
        - heading [level=2] [ref=f9e130]:
          - button "Use Coupon Code" [ref=f9e131] [cursor=pointer]
        - generic [ref=f9e132]:
          - link "Continue Shopping" [ref=f9e134] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
          - link "Checkout" [ref=f9e136] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - contentinfo [ref=f9e137]:
    - generic [ref=f9e138]:
      - generic [ref=f9e139]:
        - generic [ref=f9e140]:
          - heading "Information" [level=5] [ref=f9e141]
          - list [ref=f9e142]:
            - listitem [ref=f9e143]:
              - link "Terms & Conditions" [ref=f9e144] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f9e145]:
              - link "Delivery Information" [ref=f9e146] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f9e147]:
              - link "About Us" [ref=f9e148] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f9e149]:
              - link "Privacy Policy" [ref=f9e150] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f9e151]:
          - heading "Customer Service" [level=5] [ref=f9e152]
          - list [ref=f9e153]:
            - listitem [ref=f9e154]:
              - link "Contact Us" [ref=f9e155] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f9e156]:
              - link "Returns" [ref=f9e157] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f9e158]:
              - link "Site Map" [ref=f9e159] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f9e160]:
          - heading "Extras" [level=5] [ref=f9e161]
          - list [ref=f9e162]:
            - listitem [ref=f9e163]:
              - link "Brands" [ref=f9e164] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f9e165]:
              - link "Affiliate" [ref=f9e166] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
            - listitem [ref=f9e167]:
              - link "Specials" [ref=f9e168] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
        - generic [ref=f9e169]:
          - heading "My Account" [level=5] [ref=f9e170]
          - list [ref=f9e171]:
            - listitem [ref=f9e172]:
              - link "My Account" [ref=f9e173] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
            - listitem [ref=f9e174]:
              - link "Order History" [ref=f9e175] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
            - listitem [ref=f9e176]:
              - link "Wish List" [ref=f9e177] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
            - listitem [ref=f9e178]:
              - link "Newsletter" [ref=f9e179] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=09a6b6637e549fa70313522cc0
      - separator [ref=f9e180]
      - paragraph [ref=f9e181]:
        - text: Powered By
        - link "OpenCart" [ref=f9e182] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | /**
  2  |  * Test Case: End-to-end OpenCart customer shopping journey
  3  |  *
  4  |  * Tags: @master @sanity @regression @web
  5  |  */
  6  | import { test, expect } from "../../fixtures/pageFixtures";
  7  | import { Helper } from "../../utils/helper";
  8  | import { RandomDataUtil } from "../../utils/dataGenerator";
  9  | 
  10 | test("End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web", async ({ homePage }) => {
  11 |     const customer = RandomDataUtil.generateOpenCartCustomer();
  12 |     const { productName, productQuantity } = Helper.getProductDetails();
  13 |     const quantity = Number(productQuantity);
  14 |     let expectedUnitPrice = 602;
  15 | 
  16 |     await test.step("1) Register a dynamically generated customer", async () => {
  17 |         const registerPage = await homePage.openRegistration();
  18 |         expect(await registerPage.isRegisterPageVisible()).toBeTruthy();
  19 | 
  20 |         const account = await registerPage.register(customer);
  21 |         expect(await account.isRegistrationSuccessVisible()).toBeTruthy();
  22 |     });
  23 | 
  24 |     await test.step("2) Log out after successful registration", async () => {
  25 |         const account = await homePage.logout();
  26 |         expect(await account.isLogoutSuccessVisible()).toBeTruthy();
  27 |         await account.continueAfterLogout();
  28 |     });
  29 | 
  30 |     await test.step("3) Re-login using the generated credentials", async () => {
  31 |         const loginPage = await homePage.openLogin();
  32 |         expect(await loginPage.isLoginPageVisible()).toBeTruthy();
  33 | 
  34 |         const account = await loginPage.login(customer.email, customer.password);
  35 |         expect(await account.isAccountDashboardVisible()).toBeTruthy();
  36 |     });
  37 | 
  38 |     await test.step("4) Search for and open the known product", async () => {
  39 |         const searchPage = await homePage.search(productName);
  40 |         expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
  41 |         expect(await searchPage.hasProduct(productName)).toBeTruthy();
  42 | 
  43 |         const productPage = await searchPage.openProduct(productName);
  44 |         expect(await productPage.isProductDetailsVisible(productName)).toBeTruthy();
  45 | 
  46 |         await productPage.addToCart(quantity);
  47 |         expect(await productPage.isSuccessAlertVisible()).toBeTruthy();
  48 |     });
  49 | 
  50 |     await test.step("5) Validate product quantity, price, and cart total", async () => {
  51 |         const cartPage = await homePage.openCart();
> 52 |         expect(await cartPage.hasProduct(productName)).toBeTruthy();
     |                                                        ^ Error: expect(received).toBeTruthy()
  53 |         expect(await cartPage.hasQuantity(productName, quantity)).toBeTruthy();
  54 |         expect(await cartPage.hasPriceAndApplicableTotal(quantity, expectedUnitPrice)).toBeTruthy();
  55 |     });
  56 | 
  57 |     console.log("✅ End-to-end shopping journey completed successfully!");
  58 | });
  59 | 
```