# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/login-data-driven.spec.ts >> Invalid login - data row 2 @master @regression @web @datadriven
- Location: tests/web/login-data-driven.spec.ts:24:5

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('#alert, .alert-danger, .alert-warning').filter({ hasText: 'No match for E-Mail Address and/or Password.' }) resolved to 2 elements:
    1) <div id="alert">…</div> aka locator('#alert')
    2) <div class="alert alert-danger alert-dismissible">…</div> aka getByText('Warning: No match for E-Mail')

Call log:
    - checking visibility of locator('#alert, .alert-danger, .alert-warning').filter({ hasText: 'No match for E-Mail Address and/or Password.' })

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e3]:
    - text: "Warning: No match for E-Mail Address and/or Password."
    - button [ref=f1e5] [cursor=pointer]
  - navigation [ref=f1e6]:
    - generic [ref=f1e8]:
      - list [ref=f1e10]:
        - listitem [ref=f1e11]:
          - button [ref=f1e14] [cursor=pointer]:
            - strong [ref=f1e15]: $
            - text: Currency
        - listitem
      - list [ref=f1e18]:
        - listitem [ref=f1e19]:
          - link "123456789" [ref=f1e20] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
        - listitem [ref=f1e22]:
          - button "My Account" [ref=f1e24] [cursor=pointer]
        - listitem [ref=f1e27]:
          - link "Wish List (0)" [ref=f1e28] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb
        - listitem [ref=f1e30]:
          - link "Shopping Cart" [ref=f1e31] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f1e33]:
          - link "Checkout" [ref=f1e34] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f1e36]:
    - generic [ref=f1e38]:
      - link [ref=f1e41] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f1e42]
      - generic [ref=f1e44]:
        - textbox "Search" [ref=f1e45]
        - button [ref=f1e46] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f1e50] [cursor=pointer]
  - main [ref=f1e52]:
    - navigation [ref=f1e54]:
      - list [ref=f1e56]:
        - listitem [ref=f1e57]:
          - link "Desktops" [ref=f1e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f1e59]:
          - link "Laptops & Notebooks" [ref=f1e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f1e61]:
          - link "Components" [ref=f1e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f1e63]:
          - link "Tablets" [ref=f1e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f1e65]:
          - link "Software" [ref=f1e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f1e67]:
          - link "Phones & PDAs" [ref=f1e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f1e69]:
          - link "Cameras" [ref=f1e70] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f1e71]:
          - link "MP3 Players" [ref=f1e72] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f1e73]:
      - list [ref=f1e74]:
        - listitem [ref=f1e75]:
          - link [ref=f1e76] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f1e78]:
          - link "Account" [ref=f1e79] [cursor=pointer]:
            - /url: index.php?route=account/account&language=en-gb
        - listitem [ref=f1e80]:
          - link "Login" [ref=f1e81] [cursor=pointer]:
            - /url: index.php?route=account/login&language=en-gb
      - generic [ref=f1e82]:
        - generic [ref=f1e84]:
          - generic [ref=f1e86]:
            - heading "New Customer" [level=2] [ref=f1e87]
            - paragraph [ref=f1e88]:
              - strong [ref=f1e89]: Register Account
            - paragraph [ref=f1e90]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
            - link "Continue" [ref=f1e92] [cursor=pointer]:
              - /url: index.php?route=account/register&language=en-gb
          - generic [ref=f1e95]:
            - heading "Returning Customer" [level=2] [ref=f1e96]
            - paragraph [ref=f1e97]:
              - strong [ref=f1e98]: I am a returning customer
            - generic [ref=f1e99]:
              - generic [ref=f1e100]: E-Mail Address
              - textbox "E-Mail Address" [ref=f1e101]: abcxyz@xyz.com
            - generic [ref=f1e102]:
              - generic [ref=f1e103]: Password
              - textbox "Password" [ref=f1e104]: abcxyx
              - link "Forgotten Password" [ref=f1e105] [cursor=pointer]:
                - /url: index.php?route=account/forgotten&language=en-gb
            - button "Login" [ref=f1e107] [cursor=pointer]
        - complementary [ref=f1e108]:
          - generic [ref=f1e109]:
            - link "Login" [ref=f1e110] [cursor=pointer]:
              - /url: index.php?route=account/login&language=en-gb
            - link "Register" [ref=f1e111] [cursor=pointer]:
              - /url: index.php?route=account/register&language=en-gb
            - link "Forgotten Password" [ref=f1e112] [cursor=pointer]:
              - /url: index.php?route=account/forgotten&language=en-gb
            - link "My Account" [ref=f1e113] [cursor=pointer]:
              - /url: index.php?route=account/account&language=en-gb
            - link "Payment Methods" [ref=f1e114] [cursor=pointer]:
              - /url: index.php?route=account/payment_method&language=en-gb
            - link "Address Book" [ref=f1e115] [cursor=pointer]:
              - /url: index.php?route=account/address&language=en-gb
            - link "Wish List" [ref=f1e116] [cursor=pointer]:
              - /url: index.php?route=account/wishlist&language=en-gb
            - link "Order History" [ref=f1e117] [cursor=pointer]:
              - /url: index.php?route=account/order&language=en-gb
            - link "Downloads" [ref=f1e118] [cursor=pointer]:
              - /url: index.php?route=account/download&language=en-gb
            - link "Subscriptions" [ref=f1e119] [cursor=pointer]:
              - /url: index.php?route=account/subscription&language=en-gb
            - link "Reward Points" [ref=f1e120] [cursor=pointer]:
              - /url: index.php?route=account/reward&language=en-gb
            - link "Returns" [ref=f1e121] [cursor=pointer]:
              - /url: index.php?route=account/returns&language=en-gb
            - link "Transactions" [ref=f1e122] [cursor=pointer]:
              - /url: index.php?route=account/transaction&language=en-gb
            - link "Newsletter" [ref=f1e123] [cursor=pointer]:
              - /url: index.php?route=account/newsletter&language=en-gb
  - contentinfo [ref=f1e124]:
    - generic [ref=f1e125]:
      - generic [ref=f1e126]:
        - generic [ref=f1e127]:
          - heading "Information" [level=5] [ref=f1e128]
          - list [ref=f1e129]:
            - listitem [ref=f1e130]:
              - link "Terms & Conditions" [ref=f1e131] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f1e132]:
              - link "Delivery Information" [ref=f1e133] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f1e134]:
              - link "About Us" [ref=f1e135] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f1e136]:
              - link "Privacy Policy" [ref=f1e137] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f1e138]:
          - heading "Customer Service" [level=5] [ref=f1e139]
          - list [ref=f1e140]:
            - listitem [ref=f1e141]:
              - link "Contact Us" [ref=f1e142] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f1e143]:
              - link "Returns" [ref=f1e144] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f1e145]:
              - link "Site Map" [ref=f1e146] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f1e147]:
          - heading "Extras" [level=5] [ref=f1e148]
          - list [ref=f1e149]:
            - listitem [ref=f1e150]:
              - link "Brands" [ref=f1e151] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f1e152]:
              - link "Affiliate" [ref=f1e153] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f1e154]:
              - link "Specials" [ref=f1e155] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb
        - generic [ref=f1e156]:
          - heading "My Account" [level=5] [ref=f1e157]
          - list [ref=f1e158]:
            - listitem [ref=f1e159]:
              - link "My Account" [ref=f1e160] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb
            - listitem [ref=f1e161]:
              - link "Order History" [ref=f1e162] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb
            - listitem [ref=f1e163]:
              - link "Wish List" [ref=f1e164] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f1e165]:
              - link "Newsletter" [ref=f1e166] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb
      - separator [ref=f1e167]
      - paragraph [ref=f1e168]:
        - text: Powered By
        - link "OpenCart" [ref=f1e169] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | import { AccountPage } from "./AccountPage";
  3  | 
  4  | export class LoginPage {
  5  |     private readonly page: Page;
  6  | 
  7  |     // Locators
  8  |     private readonly email: Locator;
  9  |     private readonly password: Locator;
  10 |     private readonly loginButton: Locator;
  11 |     private readonly authenticationWarning: Locator;
  12 | 
  13 |     constructor(page: Page) {
  14 |         this.page = page;
  15 |         // Initialize locators with CSS selectors
  16 |         this.email = page.locator("#input-email");
  17 |         this.password = page.locator("#input-password");
  18 |         this.loginButton = page.locator("#content input[value='Login'], #content button[type='submit']");
  19 |         this.authenticationWarning = page.locator("#alert, .alert-danger, .alert-warning");
  20 |     }
  21 | 
  22 |     /**
  23 |      * Logs in using customer credentials
  24 |      * @param email - Customer email
  25 |      * @param password - Customer password
  26 |      * @returns Promise<AccountPage>
  27 |      */
  28 |     async login(email: string, password: string): Promise<AccountPage> {
  29 |         await this.email.fill(email);
  30 |         await this.password.fill(password);
  31 |         await this.loginButton.click();
  32 |         return new AccountPage(this.page);
  33 |     }
  34 | 
  35 |     /**
  36 |      * Verifies the login page
  37 |      * @returns Promise<boolean>
  38 |      */
  39 |     async isLoginPageVisible(): Promise<boolean> {
  40 |         const loginForm = this.page.locator("#content").getByRole("heading", { name: "Returning Customer", exact: true });
  41 |         await loginForm.waitFor({ state: "visible" });
  42 |         return await loginForm.isVisible();
  43 |     }
  44 | 
  45 |     /**
  46 |      * Verifies an authentication warning
  47 |      * @param message - Expected warning text
  48 |      * @returns Promise<boolean>
  49 |      */
  50 |     async hasAuthenticationWarning(message: string): Promise<boolean> {
> 51 |         return await this.authenticationWarning.filter({ hasText: message }).isVisible();
     |                                                                              ^ Error: locator.isVisible: Error: strict mode violation: locator('#alert, .alert-danger, .alert-warning').filter({ hasText: 'No match for E-Mail Address and/or Password.' }) resolved to 2 elements:
  52 |     }
  53 | 
  54 |     /**
  55 |      * Checks whether a required login field blocks form submission
  56 |      * @returns Promise<boolean>
  57 |      */
  58 |     async hasRequiredFieldValidation(): Promise<boolean> {
  59 |         return await this.email.evaluate(element => !(element as HTMLInputElement).checkValidity()) ||
  60 |             await this.password.evaluate(element => !(element as HTMLInputElement).checkValidity());
  61 |     }
  62 | }
  63 | 
```