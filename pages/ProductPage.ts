import { Locator, Page } from "@playwright/test";

export class ProductPage {
    private readonly page: Page;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.quantityInput = page.locator("#input-quantity");
        this.addToCartButton = page.locator("#button-cart");
        this.successAlert = page.locator(".alert-success");
    }

    /**
     * Verifies product details
     * @param productName - Product name
     * @returns Promise<boolean>
     */
    async isProductDetailsVisible(productName: string): Promise<boolean> {
        const heading = this.page.locator("#content h1", { hasText: productName });
        await heading.waitFor({ state: "visible" });
        return await heading.isVisible();
    }

    /**
     * Adds the product to cart
     * @param quantity - Quantity to add
     * @returns Promise<void>
     */
    async addToCart(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: "visible" });
    }

    /**
     * Verifies the add-to-cart success alert
     * @returns Promise<boolean>
     */
    async isSuccessAlertVisible(): Promise<boolean> {
        return await this.successAlert.isVisible();
    }
}
