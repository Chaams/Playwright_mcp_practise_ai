# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/end-to-end-shopping.spec.ts >> End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web
- Location: tests/web/end-to-end-shopping.spec.ts:10:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: localhost
      - text: refused to connect.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
    - generic [ref=e16]: ERR_CONNECTION_REFUSED
  - generic [ref=e17]:
    - button "Reload" [ref=e19] [cursor=pointer]
    - button "Details" [ref=e20] [cursor=pointer]
```

# Test source

```ts
  1  | import "dotenv/config";
  2  | import { test as base } from "@playwright/test";
  3  | import { HomePage } from "../pages/HomePage";
  4  | import { RegisterPage } from "../pages/RegisterPage";
  5  | import { LoginPage } from "../pages/LoginPage";
  6  | import { AccountPage } from "../pages/AccountPage";
  7  | import { SearchPage } from "../pages/SearchPage";
  8  | import { ProductPage } from "../pages/ProductPage";
  9  | import { CartPage } from "../pages/CartPage";
  10 | 
  11 | const APP_URL = process.env.WEB_APP_URL || "http://localhost/opencart/upload/";
  12 | 
  13 | type PageFixtures = {
  14 |     homePage: HomePage;
  15 |     registerPage: RegisterPage;
  16 |     loginPage: LoginPage;
  17 |     accountPage: AccountPage;
  18 |     searchPage: SearchPage;
  19 |     productPage: ProductPage;
  20 |     cartPage: CartPage;
  21 | };
  22 | 
  23 | export const test = base.extend<PageFixtures>({
  24 |     homePage: async ({ page }, use) => {
> 25 |         await page.goto(APP_URL);
     |                    ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  26 |         await use(new HomePage(page));
  27 |     },
  28 |     registerPage: async ({ page }, use) => {
  29 |         await use(new RegisterPage(page));
  30 |     },
  31 |     loginPage: async ({ page }, use) => {
  32 |         await use(new LoginPage(page));
  33 |     },
  34 |     accountPage: async ({ page }, use) => {
  35 |         await use(new AccountPage(page));
  36 |     },
  37 |     searchPage: async ({ page }, use) => {
  38 |         await use(new SearchPage(page));
  39 |     },
  40 |     productPage: async ({ page }, use) => {
  41 |         await use(new ProductPage(page));
  42 |     },
  43 |     cartPage: async ({ page }, use) => {
  44 |         await use(new CartPage(page));
  45 |     },
  46 | });
  47 | 
  48 | export { expect } from "@playwright/test";
  49 | 
```