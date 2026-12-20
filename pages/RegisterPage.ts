import { Locator, Page } from "@playwright/test";
import { AccountPage } from "./AccountPage";

export interface OpenCartCustomer {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
}

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly confirmPassword: Locator;
    private readonly privacyPolicy: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.firstName = page.locator("#input-firstname");
        this.lastName = page.locator("#input-lastname");
        this.email = page.locator("#input-email");
        this.telephone = page.locator("#input-telephone");
        this.password = page.locator("#input-password");
        this.confirmPassword = page.locator("#input-confirm");
        this.privacyPolicy = page.locator("input[name='agree']");
        this.continueButton = page.locator("#content button[type='submit'], #content input[type='submit']");
    }

    /**
     * Registers a customer
     * @param customer - Generated customer details
     * @returns Promise<AccountPage>
     */
    async register(customer: OpenCartCustomer): Promise<AccountPage> {
        await this.firstName.fill(customer.firstName);
        await this.lastName.fill(customer.lastName);
        await this.email.fill(customer.email);
        if (await this.telephone.count()) {
            await this.telephone.fill(customer.telephone);
        }
        await this.password.fill(customer.password);
        if (await this.confirmPassword.count()) {
            await this.confirmPassword.fill(customer.password);
        }
        await this.privacyPolicy.check();
        await this.continueButton.click();
        return new AccountPage(this.page);
    }

    /**
     * Verifies the registration page
     * @returns Promise<boolean>
     */
    async isRegisterPageVisible(): Promise<boolean> {
        const heading = this.page.locator("#content h1", { hasText: "Register Account" });
        await heading.waitFor({ state: "visible" });
        return await heading.isVisible();
    }
}
