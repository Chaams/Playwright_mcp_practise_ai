# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/end-to-end-shopping.spec.ts >> End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web
- Location: tests/web/end-to-end-shopping.spec.ts:10:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#content .table-bordered').last().getByText('Total:', { exact: true }).locator('xpath=ancestor::tr').locator('td').last()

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
            - /url: index.php?route=account/wishlist&language=en-gb&customer_token=98f74a482b9150c564003efb09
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
                    - /url: index.php?route=checkout/cart.remove&language=en-gb&key=2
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
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=98f74a482b9150c564003efb09
            - listitem [ref=f9e167]:
              - link "Specials" [ref=f9e168] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb&customer_token=98f74a482b9150c564003efb09
        - generic [ref=f9e169]:
          - heading "My Account" [level=5] [ref=f9e170]
          - list [ref=f9e171]:
            - listitem [ref=f9e172]:
              - link "My Account" [ref=f9e173] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb&customer_token=98f74a482b9150c564003efb09
            - listitem [ref=f9e174]:
              - link "Order History" [ref=f9e175] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=98f74a482b9150c564003efb09
            - listitem [ref=f9e176]:
              - link "Wish List" [ref=f9e177] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=98f74a482b9150c564003efb09
            - listitem [ref=f9e178]:
              - link "Newsletter" [ref=f9e179] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=98f74a482b9150c564003efb09
      - separator [ref=f9e180]
      - paragraph [ref=f9e181]:
        - text: Powered By
        - link "OpenCart" [ref=f9e182] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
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
  11 |         this.cartTable = page.locator("#content table tbody").first();
  12 |         this.totalTable = page.locator("#content table").last();
  13 |     }
  14 | 
  15 |     /**
  16 |      * Verifies the cart contains the expected product
  17 |      * @param productName - Product name
  18 |      * @returns Promise<boolean>
  19 |      */
  20 |     async hasProduct(productName: string): Promise<boolean> {
  21 |         return await this.cartTable.getByText(productName, { exact: true }).first().isVisible();
  22 |     }
  23 | 
  24 |     /**
  25 |      * Verifies the quantity for the expected product
  26 |      * @param productName - Product name
  27 |      * @param quantity - Expected quantity
  28 |      * @returns Promise<boolean>
  29 |      */
  30 |     async hasQuantity(productName: string, quantity: number): Promise<boolean> {
  31 |         const row = this.cartTable.locator("tr").filter({ hasText: productName }).first();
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
  43 |         const unitPriceText = await row.locator("td").nth(3).innerText();
  44 |         const lineTotal = await row.locator("td").nth(4).innerText();
  45 |         const unitPrice = this.extractPrice(unitPriceText);
  46 |         const lineTotalPrice = this.extractPrice(lineTotal);
  47 |         const totalsTable = this.page.locator("#content .table-bordered").last();
  48 |         const totalRow = totalsTable.getByText("Total:", { exact: true }).locator("xpath=ancestor::tr");
> 49 |         const cartTotalText = await totalRow.locator("td").last().innerText();
     |                                                                   ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  50 |         const cartTotal = this.extractPrice(cartTotalText);
  51 |         return unitPrice === expectedPrice &&
  52 |             lineTotalPrice === expectedPrice * quantity &&
  53 |             cartTotal === expectedPrice * quantity;
  54 |     }
  55 | 
  56 |     private extractPrice(text: string): number {
  57 |         const match = text.match(/(?:[$€£])\s?([\d,]+(?:\.\d{2})?)/);
  58 |         return match ? Number(match[1].replace(/,/g, "")) : 0;
  59 |     }
  60 | }
  61 | 
```