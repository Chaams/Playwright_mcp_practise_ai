import { Locator, Page } from "@playwright/test";
import { AccountPage } from "./AccountPage";

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly email: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.email = page.locator("#input-email");
        this.password = page.locator("#input-password");
        this.loginButton = page.locator("#content input[value='Login'], #content button[type='submit']");
    }

    /**
     * Logs in using customer credentials
     * @param email - Customer email
     * @param password - Customer password
     * @returns Promise<AccountPage>
     */
    async login(email: string, password: string): Promise<AccountPage> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
        return new AccountPage(this.page);
    }

    /**
     * Verifies the login page
     * @returns Promise<boolean>
     */
    async isLoginPageVisible(): Promise<boolean> {
        const loginForm = this.page.locator("#content").getByRole("heading", { name: "Returning Customer", exact: true });
        await loginForm.waitFor({ state: "visible" });
        return await loginForm.isVisible();
    }

    /**
     * Verifies an authentication warning
     * @param message - Expected warning text
     * @returns Promise<boolean>
     */
    async hasAuthenticationWarning(message: string): Promise<boolean> {
        const warning = this.page.getByText(message, { exact: false }).first();
        await warning.waitFor({ state: "visible" });
        return (await warning.innerText()).includes(message);
    }

    /**
     * Checks whether a required login field blocks form submission
     * @returns Promise<boolean>
     */
    async hasRequiredFieldValidation(): Promise<boolean> {
        return await this.email.evaluate(element => !(element as HTMLInputElement).checkValidity()) ||
            await this.password.evaluate(element => !(element as HTMLInputElement).checkValidity());
    }

    /**
     * Checks whether the email field remains empty
     * @returns Promise<boolean>
     */
    async isEmailEmpty(): Promise<boolean> {
        return (await this.email.inputValue()) === "";
    }

    /**
     * Checks whether the password field remains empty
     * @returns Promise<boolean>
     */
    async isPasswordEmpty(): Promise<boolean> {
        return (await this.password.inputValue()) === "";
    }
}
