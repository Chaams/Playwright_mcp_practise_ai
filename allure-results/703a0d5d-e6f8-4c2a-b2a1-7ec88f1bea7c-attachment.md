# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/login-data-driven.spec.ts >> Valid login - data row 1 @master @regression @web @datadriven
- Location: tests/web/login-data-driven.spec.ts:27:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f6e1]:
  - navigation [ref=f6e2]:
    - generic [ref=f6e4]:
      - list [ref=f6e6]:
        - listitem [ref=f6e7]:
          - button [ref=f6e10] [cursor=pointer]:
            - strong [ref=f6e11]: $
            - text: Currency
        - listitem
      - list [ref=f6e14]:
        - listitem [ref=f6e15]:
          - link "123456789" [ref=f6e16] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
        - listitem [ref=f6e18]:
          - button "My Account" [ref=f6e20] [cursor=pointer]
        - listitem [ref=f6e23]:
          - link "Wish List (0)" [ref=f6e24] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
        - listitem [ref=f6e26]:
          - link "Shopping Cart" [ref=f6e27] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f6e29]:
          - link "Checkout" [ref=f6e30] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f6e32]:
    - generic [ref=f6e34]:
      - link [ref=f6e37] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f6e38]
      - generic [ref=f6e40]:
        - textbox "Search" [ref=f6e41]
        - button [ref=f6e42] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f6e46] [cursor=pointer]
  - main [ref=f6e48]:
    - navigation [ref=f6e50]:
      - list [ref=f6e52]:
        - listitem [ref=f6e53]:
          - link "Desktops" [ref=f6e54] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f6e55]:
          - link "Laptops & Notebooks" [ref=f6e56] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f6e57]:
          - link "Components" [ref=f6e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f6e59]:
          - link "Tablets" [ref=f6e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f6e61]:
          - link "Software" [ref=f6e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f6e63]:
          - link "Phones & PDAs" [ref=f6e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f6e65]:
          - link "Cameras" [ref=f6e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f6e67]:
          - link "MP3 Players" [ref=f6e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f6e69]:
      - list [ref=f6e70]:
        - listitem [ref=f6e71]:
          - link [ref=f6e72] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f6e74]:
          - link "Account" [ref=f6e75] [cursor=pointer]:
            - /url: index.php?route=account/account&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
      - generic [ref=f6e76]:
        - generic [ref=f6e77]:
          - heading "My Account" [level=1] [ref=f6e78]
          - list [ref=f6e79]:
            - listitem [ref=f6e80]:
              - link "Edit your account information" [ref=f6e81] [cursor=pointer]:
                - /url: index.php?route=account/edit&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e82]:
              - link "Change your password" [ref=f6e83] [cursor=pointer]:
                - /url: index.php?route=account/password&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e84]:
              - link "Stored payment methods" [ref=f6e85] [cursor=pointer]:
                - /url: index.php?route=account/payment_method&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e86]:
              - link "Modify your address book entries" [ref=f6e87] [cursor=pointer]:
                - /url: index.php?route=account/address&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e88]:
              - link "Modify your wish list" [ref=f6e89] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
          - heading "My Orders" [level=2] [ref=f6e90]
          - list [ref=f6e91]:
            - listitem [ref=f6e92]:
              - link "View your order history" [ref=f6e93] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e94]:
              - link "Subscriptions" [ref=f6e95] [cursor=pointer]:
                - /url: index.php?route=account/subscription&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e96]:
              - link "Downloads" [ref=f6e97] [cursor=pointer]:
                - /url: index.php?route=account/download&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e98]:
              - link "Your Reward Points" [ref=f6e99] [cursor=pointer]:
                - /url: index.php?route=account/reward&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e100]:
              - link "View your return requests" [ref=f6e101] [cursor=pointer]:
                - /url: index.php?route=account/returns&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e102]:
              - link "Your Transactions" [ref=f6e103] [cursor=pointer]:
                - /url: index.php?route=account/transaction&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
          - heading "My Affiliate Account" [level=2] [ref=f6e104]
          - list [ref=f6e105]:
            - listitem [ref=f6e106]:
              - link "Register for an affiliate account" [ref=f6e107] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
          - heading "Newsletter" [level=2] [ref=f6e108]
          - list [ref=f6e109]:
            - listitem [ref=f6e110]:
              - link "Subscribe / unsubscribe to newsletter" [ref=f6e111] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
        - complementary [ref=f6e112]:
          - generic [ref=f6e113]:
            - link "My Account" [ref=f6e114] [cursor=pointer]:
              - /url: index.php?route=account/account&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Edit Account" [ref=f6e115] [cursor=pointer]:
              - /url: index.php?route=account/edit&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Password" [ref=f6e116] [cursor=pointer]:
              - /url: index.php?route=account/password&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Payment Methods" [ref=f6e117] [cursor=pointer]:
              - /url: index.php?route=account/payment_method&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Address Book" [ref=f6e118] [cursor=pointer]:
              - /url: index.php?route=account/address&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Wish List" [ref=f6e119] [cursor=pointer]:
              - /url: index.php?route=account/wishlist&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Order History" [ref=f6e120] [cursor=pointer]:
              - /url: index.php?route=account/order&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Downloads" [ref=f6e121] [cursor=pointer]:
              - /url: index.php?route=account/download&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Subscriptions" [ref=f6e122] [cursor=pointer]:
              - /url: index.php?route=account/subscription&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Reward Points" [ref=f6e123] [cursor=pointer]:
              - /url: index.php?route=account/reward&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Returns" [ref=f6e124] [cursor=pointer]:
              - /url: index.php?route=account/returns&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Transactions" [ref=f6e125] [cursor=pointer]:
              - /url: index.php?route=account/transaction&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Newsletter" [ref=f6e126] [cursor=pointer]:
              - /url: index.php?route=account/newsletter&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - link "Logout" [ref=f6e127] [cursor=pointer]:
              - /url: index.php?route=account/logout&language=en-gb
  - contentinfo [ref=f6e128]:
    - generic [ref=f6e129]:
      - generic [ref=f6e130]:
        - generic [ref=f6e131]:
          - heading "Information" [level=5] [ref=f6e132]
          - list [ref=f6e133]:
            - listitem [ref=f6e134]:
              - link "Terms & Conditions" [ref=f6e135] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f6e136]:
              - link "Delivery Information" [ref=f6e137] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f6e138]:
              - link "About Us" [ref=f6e139] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f6e140]:
              - link "Privacy Policy" [ref=f6e141] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f6e142]:
          - heading "Customer Service" [level=5] [ref=f6e143]
          - list [ref=f6e144]:
            - listitem [ref=f6e145]:
              - link "Contact Us" [ref=f6e146] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f6e147]:
              - link "Returns" [ref=f6e148] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f6e149]:
              - link "Site Map" [ref=f6e150] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f6e151]:
          - heading "Extras" [level=5] [ref=f6e152]
          - list [ref=f6e153]:
            - listitem [ref=f6e154]:
              - link "Brands" [ref=f6e155] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f6e156]:
              - link "Affiliate" [ref=f6e157] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e158]:
              - link "Specials" [ref=f6e159] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
        - generic [ref=f6e160]:
          - heading "My Account" [level=5] [ref=f6e161]
          - list [ref=f6e162]:
            - listitem [ref=f6e163]:
              - link "My Account" [ref=f6e164] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e165]:
              - link "Order History" [ref=f6e166] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e167]:
              - link "Wish List" [ref=f6e168] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
            - listitem [ref=f6e169]:
              - link "Newsletter" [ref=f6e170] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=1d1cc68d34dc1c1f74bdbe51e5
      - separator [ref=f6e171]
      - paragraph [ref=f6e172]:
        - text: Powered By
        - link "OpenCart" [ref=f6e173] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | /**
  2  |  * Test Case: Data-driven customer login
  3  |  *
  4  |  * Tags: @master @regression @web @datadriven
  5  |  */
  6  | import { test, expect } from "../../fixtures/pageFixtures";
  7  | import { DataProvider } from "../../utils/DataReader";
  8  | import { RandomDataUtil } from "../../utils/dataGenerator";
  9  | 
  10 | interface LoginData {
  11 |     testName?: string;
  12 |     TestName?: string;
  13 |     email: string;
  14 |     password: string;
  15 |     expected: "success" | "failure";
  16 | }
  17 | 
  18 | const loginData = DataProvider.readJson("./testdata/opencart_logindata.json") as LoginData[];
  19 | 
  20 | for (const [index, data] of loginData.entries()) {
  21 |     const testName = data.testName ?? data.TestName ?? `Login row ${index + 1}`;
  22 |     const email = data.email.trim() === "{{unique}}"
  23 |         ? RandomDataUtil.generateOpenCartCustomer().email
  24 |         : data.email.trim();
  25 |     const password = data.password.trim();
  26 | 
  27 |     test(`${testName} - data row ${index + 1} @master @regression @web @datadriven`, async ({ homePage, loginPage, accountPage }) => {
  28 |         if (data.expected === "success" && data.email.trim() === "{{unique}}") {
  29 |             const customer = {
  30 |                 ...RandomDataUtil.generateOpenCartCustomer(),
  31 |                 email,
  32 |                 password,
  33 |             };
  34 |             const registerPage = await homePage.openRegistration();
  35 |             const createdAccount = await registerPage.register(customer);
  36 |             expect(await createdAccount.isRegistrationSuccessVisible()).toBeTruthy();
  37 |             const logoutPage = await homePage.logout();
  38 |             await logoutPage.continueAfterLogout();
  39 |         }
  40 | 
  41 |         await test.step("1) Open login and submit row credentials", async () => {
  42 |             const login = await homePage.openLogin();
  43 |             expect(await login.isLoginPageVisible()).toBeTruthy();
  44 |             await login.login(email, password);
  45 |         });
  46 | 
  47 |         await test.step("2) Validate the expected authentication outcome", async () => {
  48 |             if (data.expected === "success") {
> 49 |                 expect(await accountPage.isAccountDashboardVisible()).toBeTruthy();
     |                                                                       ^ Error: expect(received).toBeTruthy()
  50 |                 return;
  51 |             }
  52 | 
  53 |             const requiredValidation = await loginPage.hasRequiredFieldValidation();
  54 |             const authenticationWarning = await loginPage.hasAuthenticationWarning(
  55 |                 "No match for E-Mail Address and/or Password."
  56 |             );
  57 |             expect(requiredValidation || authenticationWarning).toBeTruthy();
  58 |             expect(await accountPage.isAccountDashboardVisible()).toBeFalsy();
  59 |         });
  60 | 
  61 |         console.log(`✅ Validated login data row ${index + 1}: ${testName}`);
  62 |     });
  63 | }
  64 | 
```