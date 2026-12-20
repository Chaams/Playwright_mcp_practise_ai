import { Page } from "@playwright/test";

export class AccountPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Verifies successful registration
     * @returns Promise<boolean>
     */
    async isRegistrationSuccessVisible(): Promise<boolean> {
        const heading = this.page.locator("#content h1", { hasText: "Your Account Has Been Created!" });
        await heading.waitFor({ state: "visible" });
        return await heading.isVisible();
    }

    /**
     * Verifies the account dashboard
     * @returns Promise<boolean>
     */
    async isAccountDashboardVisible(): Promise<boolean> {
        const heading = this.page.locator("#content").getByRole("heading", { name: "My Account", exact: true });
        await heading.waitFor({ state: "visible" });
        return await heading.isVisible();
    }

    /**
     * Verifies the logout confirmation page
     * @returns Promise<boolean>
     */
    async isLogoutSuccessVisible(): Promise<boolean> {
        const heading = this.page.locator("#content h1", { hasText: "Account Logout" });
        await heading.waitFor({ state: "visible" });
        return await heading.isVisible();
    }

    /**
     * Continues to the homepage after logout
     * @returns Promise<void>
     */
    async continueAfterLogout(): Promise<void> {
        await this.page.getByRole("link", { name: "Continue", exact: true }).click();
    }
}
