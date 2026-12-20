import { Locator, Page } from "@playwright/test";
import { RegisterPage } from "./RegisterPage";
import { LoginPage } from "./LoginPage";
import { AccountPage } from "./AccountPage";
import { SearchPage } from "./SearchPage";
import { CartPage } from "./CartPage";

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;
    private readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountMenu = page.getByRole("button", { name: "My Account", exact: true });
        this.registerLink = page.locator("a[href*='route=account/register']").first();
        this.loginLink = page.locator("a[href*='route=account/login']").first();
        this.logoutLink = page.locator("a[href*='route=account/logout']").first();
        this.searchInput = page.locator("input[name='search']").first();
        this.searchButton = page.locator("#search button, header button[type='button'], header button").filter({ has: page.locator("svg") }).first();
        this.cartLink = page.locator("a[href*='route=checkout/cart']").first();
    }

    /**
     * Opens the registration page
     * @returns Promise<RegisterPage>
     */
    async openRegistration(): Promise<RegisterPage> {
        await this.myAccountMenu.click();
        await this.registerLink.click();
        return new RegisterPage(this.page);
    }

    /**
     * Opens the login page
     * @returns Promise<LoginPage>
     */
    async openLogin(): Promise<LoginPage> {
        await this.myAccountMenu.click();
        await this.loginLink.click();
        return new LoginPage(this.page);
    }

    /**
     * Logs out when the customer is authenticated
     * @returns Promise<AccountPage>
     */
    async logout(): Promise<AccountPage> {
        await this.myAccountMenu.click();
        await this.logoutLink.click();
        return new AccountPage(this.page);
    }

    /**
     * Searches for a product
     * @param productName - Product name to search
     * @returns Promise<SearchPage>
     */
    async search(productName: string): Promise<SearchPage> {
        await this.searchInput.fill(productName);
        await this.searchInput.press("Enter");
        return new SearchPage(this.page);
    }

    /**
     * Opens the shopping cart
     * @returns Promise<CartPage>
     */
    async openCart(): Promise<CartPage> {
        await this.cartLink.click();
        return new CartPage(this.page);
    }

    /**
     * Checks whether the account menu still offers logout
     * @returns Promise<boolean>
     */
    async isLogoutOptionAvailable(): Promise<boolean> {
        await this.myAccountMenu.click();
        return await this.logoutLink.isVisible();
    }
}
