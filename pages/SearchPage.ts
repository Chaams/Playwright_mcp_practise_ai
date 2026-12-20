import { Locator, Page } from "@playwright/test";
import { ProductPage } from "./ProductPage";

export class SearchPage {
    private readonly page: Page;
    private readonly searchHeading: Locator;
    private readonly productLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.searchHeading = page.getByRole("heading", { name: "Search -", exact: false });
        this.productLinks = page.locator("#content .product-thumb");
    }

    /**
     * Opens a named product from the search results
     * @param productName - Product name
     * @returns Promise<ProductPage>
     */
    async openProduct(productName: string): Promise<ProductPage> {
        await this.page.locator("#content .product-thumb h4 a", { hasText: productName }).first().click();
        return new ProductPage(this.page);
    }

    /**
     * Verifies a product appears in search results
     * @param productName - Product name
     * @returns Promise<boolean>
     */
    async hasProduct(productName: string): Promise<boolean> {
        return await this.productLinks.locator("h4 a", { hasText: productName }).first().isVisible();
    }

    /**
     * Verifies the search results page
     * @returns Promise<boolean>
     */
    async isSearchResultsVisible(): Promise<boolean> {
        return await this.searchHeading.isVisible();
    }
}
