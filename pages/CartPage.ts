import { Locator, Page } from "@playwright/test";

export class CartPage {
    private readonly page: Page;
    private readonly cartTable: Locator;
    private readonly totalTable: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.cartTable = page.locator("#content table tbody").first();
        this.totalTable = page.locator("#content table").last();
    }

    /**
     * Verifies the cart contains the expected product
     * @param productName - Product name
     * @returns Promise<boolean>
     */
    async hasProduct(productName: string): Promise<boolean> {
        return await this.cartTable.getByText(productName, { exact: true }).first().isVisible();
    }

    /**
     * Verifies the quantity for the expected product
     * @param productName - Product name
     * @param quantity - Expected quantity
     * @returns Promise<boolean>
     */
    async hasQuantity(productName: string, quantity: number): Promise<boolean> {
        const row = this.cartTable.locator("tr").filter({ hasText: productName }).first();
        return await row.locator("input[name^='quantity']").inputValue().then(value => value === String(quantity));
    }

    /**
     * Verifies the unit price and final cart total
     * @param quantity - Expected quantity
     * @param expectedPrice - Expected unit price
     * @returns Promise<boolean>
     */
    async hasPriceAndApplicableTotal(quantity: number, expectedPrice: number): Promise<boolean> {
        const row = this.cartTable.locator("tr").first();
        const unitPriceText = await row.locator("td").nth(4).innerText();
        const lineTotal = await row.locator("td").nth(5).innerText();
        const unitPrice = this.extractPrice(unitPriceText);
        const lineTotalPrice = this.extractPrice(lineTotal);
        const totalsTable = this.page.locator("#content table").last();
        const totalRow = totalsTable.locator("tr").filter({ hasText: "Total" }).last();
        const cartTotalText = await totalRow.locator("td").last().innerText();
        const cartTotal = this.extractPrice(cartTotalText);
        return unitPrice === expectedPrice &&
            lineTotalPrice === expectedPrice * quantity &&
            cartTotal === expectedPrice * quantity;
    }

    private extractPrice(text: string): number {
        const match = text.match(/(?:[$€£])\s?([\d,]+(?:\.\d{2})?)/);
        return match ? Number(match[1].replace(/,/g, "")) : 0;
    }
}
