# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/end-to-end-shopping.spec.ts >> End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web
- Location: tests/web/end-to-end-shopping.spec.ts:10:1

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('form table.table-bordered tbody').getByRole('link', { name: 'MacBook', exact: true }) resolved to 2 elements:
    1) <a href="https://awesomeqa.com/ui/index.php?route=product/product&product_id=43">…</a> aka getByRole('link', { name: 'MacBook' }).first()
    2) <a href="https://awesomeqa.com/ui/index.php?route=product/product&product_id=43">MacBook</a> aka locator('#content').getByText('MacBook')

Call log:
    - checking visibility of locator('form table.table-bordered tbody').getByRole('link', { name: 'MacBook', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=f9e1]:
  - navigation [ref=f9e2]:
    - generic [ref=f9e3]:
      - button "$ Currency " [ref=f9e7] [cursor=pointer]:
        - strong [ref=f9e8]: $
        - text: Currency
        - generic [ref=f9e9]: 
      - list [ref=f9e11]:
        - listitem [ref=f9e12]:
          - link "" [ref=f9e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f9e15]:
          - link " My Account" [ref=f9e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f9e17]: 
            - text: My Account
        - listitem [ref=f9e19]:
          - link " Wish List (0)" [ref=f9e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f9e21]: 
            - text: Wish List (0)
        - listitem [ref=f9e22]:
          - link " Shopping Cart" [ref=f9e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f9e24]: 
            - text: Shopping Cart
        - listitem [ref=f9e25]:
          - link " Checkout" [ref=f9e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f9e27]: 
            - text: Checkout
  - banner [ref=f9e28]:
    - generic [ref=f9e30]:
      - link [ref=f9e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f9e34]
      - generic [ref=f9e36]:
        - textbox "Search" [ref=f9e37]
        - button "" [ref=f9e39] [cursor=pointer]
      - generic [ref=f9e42]:
        - button " 1 item(s) - $602.00" [ref=f9e43] [cursor=pointer]:
          - generic [ref=f9e44]: 
          - text: 1 item(s) - $602.00
        - text:   
  - navigation [ref=f9e46]:
    - generic: 
    - list [ref=f9e48]:
      - listitem [ref=f9e49]:
        - link "Desktops" [ref=f9e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f9e51]:
        - link "Laptops & Notebooks" [ref=f9e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f9e53]:
        - link "Components" [ref=f9e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f9e55]:
        - link "Tablets" [ref=f9e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f9e57]:
        - link "Software" [ref=f9e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f9e59]:
        - link "Phones & PDAs" [ref=f9e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f9e61]:
        - link "Cameras" [ref=f9e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f9e63]:
        - link "MP3 Players" [ref=f9e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f9e65]:
    - list [ref=f9e66]:
      - listitem [ref=f9e67]:
        - link "" [ref=f9e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f9e70]:
        - link "Shopping Cart" [ref=f9e71] [cursor=pointer]:
          - /url: index.php?route=checkout/cart
    - generic [ref=f9e72]:
      - generic [ref=f9e73]: 
      - text: Products marked with *** are not available in the desired quantity or not in stock!
      - button "×" [ref=f9e74] [cursor=pointer]
    - generic [ref=f9e76]:
      - heading "Shopping Cart (0.00kg)" [level=1] [ref=f9e77]
      - table [ref=f9e80]:
        - rowgroup [ref=f9e81]:
          - row [ref=f9e82]:
            - cell "Image" [ref=f9e83]
            - cell "Product Name" [ref=f9e84]
            - cell "Model" [ref=f9e85]
            - cell "Quantity" [ref=f9e86]
            - cell "Unit Price" [ref=f9e87]
            - cell "Total" [ref=f9e88]
        - rowgroup [ref=f9e89]:
          - row [ref=f9e90]:
            - cell [ref=f9e91]:
              - link [ref=f9e92] [cursor=pointer]:
                - /url: index.php?route=product/product&product_id=43
                - img "MacBook" [ref=f9e93]
            - cell [ref=f9e94]:
              - link "MacBook" [ref=f9e95] [cursor=pointer]:
                - /url: index.php?route=product/product&product_id=43
              - text: "*** Reward Points: 600"
            - cell "Product 16" [ref=f9e96]
            - cell [ref=f9e97]:
              - generic [ref=f9e98]:
                - textbox [ref=f9e99]: "1"
                - generic [ref=f9e100]:
                  - button "" [ref=f9e101] [cursor=pointer]
                  - button "" [ref=f9e103] [cursor=pointer]
            - cell "$602.00" [ref=f9e105]
            - cell "$602.00" [ref=f9e106]
      - heading "What would you like to do next?" [level=2] [ref=f9e107]
      - paragraph [ref=f9e108]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
      - generic [ref=f9e109]:
        - heading [level=4] [ref=f9e112]:
          - link "Use Coupon Code " [ref=f9e113] [cursor=pointer]:
            - /url: "#collapse-coupon"
            - text: Use Coupon Code
            - generic [ref=f9e114]: 
        - heading [level=4] [ref=f9e117]:
          - link "Use Gift Certificate " [ref=f9e118] [cursor=pointer]:
            - /url: "#collapse-voucher"
            - text: Use Gift Certificate
            - generic [ref=f9e119]: 
      - table [ref=f9e122]:
        - rowgroup [ref=f9e123]:
          - row [ref=f9e124]:
            - cell [ref=f9e125]:
              - strong [ref=f9e126]: "Sub-Total:"
            - cell "$500.00" [ref=f9e127]
          - row [ref=f9e128]:
            - cell [ref=f9e129]:
              - strong [ref=f9e130]: "Eco Tax (-2.00):"
            - cell "$2.00" [ref=f9e131]
          - row [ref=f9e132]:
            - cell [ref=f9e133]:
              - strong [ref=f9e134]: "VAT (20%):"
            - cell "$100.00" [ref=f9e135]
          - row [ref=f9e136]:
            - cell [ref=f9e137]:
              - strong [ref=f9e138]: "Total:"
            - cell "$602.00" [ref=f9e139]
      - generic [ref=f9e140]:
        - link "Continue Shopping" [ref=f9e142] [cursor=pointer]:
          - /url: index.php?route=common/home
        - link "Checkout" [ref=f9e144] [cursor=pointer]:
          - /url: index.php?route=checkout/checkout
  - contentinfo [ref=f9e145]:
    - generic [ref=f9e146]:
      - generic [ref=f9e147]:
        - generic [ref=f9e148]:
          - heading "Information" [level=5] [ref=f9e149]
          - list [ref=f9e150]:
            - listitem [ref=f9e151]:
              - link "About Us" [ref=f9e152] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f9e153]:
              - link "Delivery Information" [ref=f9e154] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f9e155]:
              - link "Privacy Policy" [ref=f9e156] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f9e157]:
              - link "Terms & Conditions" [ref=f9e158] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f9e159]:
          - heading "Customer Service" [level=5] [ref=f9e160]
          - list [ref=f9e161]:
            - listitem [ref=f9e162]:
              - link "Contact Us" [ref=f9e163] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f9e164]:
              - link "Returns" [ref=f9e165] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f9e166]:
              - link "Site Map" [ref=f9e167] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f9e168]:
          - heading "Extras" [level=5] [ref=f9e169]
          - list [ref=f9e170]:
            - listitem [ref=f9e171]:
              - link "Brands" [ref=f9e172] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f9e173]:
              - link "Gift Certificates" [ref=f9e174] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f9e175]:
              - link "Affiliate" [ref=f9e176] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f9e177]:
              - link "Specials" [ref=f9e178] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f9e179]:
          - heading "My Account" [level=5] [ref=f9e180]
          - list [ref=f9e181]:
            - listitem [ref=f9e182]:
              - link "My Account" [ref=f9e183] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f9e184]:
              - link "Order History" [ref=f9e185] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f9e186]:
              - link "Wish List" [ref=f9e187] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f9e188]:
              - link "Newsletter" [ref=f9e189] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f9e190]
      - paragraph [ref=f9e191]:
        - text: Powered By
        - link "OpenCart" [ref=f9e192] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: TheTestingAcademy eCommerce © 2026
```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class CartPage {
  4  |     private readonly page: Page;
  5  |     private readonly cartTable: Locator;
  6  |     private readonly totalTable: Locator;
  7  | 
  8  |     constructor(page: Page) {
  9  |         this.page = page;
  10 |         // Initialize locators with CSS selectors
  11 |         this.cartTable = page.locator("form table.table-bordered tbody");
  12 |         this.totalTable = page.locator("#content .table.table-bordered.table-responsive");
  13 |     }
  14 | 
  15 |     /**
  16 |      * Verifies the cart contains the expected product
  17 |      * @param productName - Product name
  18 |      * @returns Promise<boolean>
  19 |      */
  20 |     async hasProduct(productName: string): Promise<boolean> {
> 21 |         return await this.cartTable.getByRole("link", { name: productName, exact: true }).isVisible();
     |                                                                                           ^ Error: locator.isVisible: Error: strict mode violation: locator('form table.table-bordered tbody').getByRole('link', { name: 'MacBook', exact: true }) resolved to 2 elements:
  22 |     }
  23 | 
  24 |     /**
  25 |      * Verifies the quantity for the expected product
  26 |      * @param productName - Product name
  27 |      * @param quantity - Expected quantity
  28 |      * @returns Promise<boolean>
  29 |      */
  30 |     async hasQuantity(productName: string, quantity: number): Promise<boolean> {
  31 |         const row = this.cartTable.locator("tr").filter({ has: this.page.getByRole("link", { name: productName, exact: true }) });
  32 |         return await row.locator("input[name^='quantity']").inputValue().then(value => value === String(quantity));
  33 |     }
  34 | 
  35 |     /**
  36 |      * Verifies the unit price and final cart total
  37 |      * @param quantity - Expected quantity
  38 |      * @param expectedPrice - Expected unit price
  39 |      * @returns Promise<boolean>
  40 |      */
  41 |     async hasPriceAndApplicableTotal(quantity: number, expectedPrice: number): Promise<boolean> {
  42 |         const row = this.cartTable.locator("tr").first();
  43 |         const text = await row.innerText();
  44 |         const unitPrice = this.extractPrice(text);
  45 |         const lineTotal = await row.locator("td").last().innerText();
  46 |         const lineTotalPrice = this.extractPrice(lineTotal);
  47 |         const totalText = await this.page
  48 |             .getByText("Total:", { exact: false })
  49 |             .last()
  50 |             .locator("..")
  51 |             .innerText();
  52 |         const cartTotal = this.extractPrice(totalText);
  53 |         return unitPrice === expectedPrice &&
  54 |             lineTotalPrice === expectedPrice * quantity &&
  55 |             cartTotal === expectedPrice * quantity;
  56 |     }
  57 | 
  58 |     private extractPrice(text: string): number {
  59 |         const match = text.match(/(?:[$€£])\s?([\d,]+(?:\.\d{2})?)/);
  60 |         return match ? Number(match[1].replace(/,/g, "")) : 0;
  61 |     }
  62 | }
  63 | 
```