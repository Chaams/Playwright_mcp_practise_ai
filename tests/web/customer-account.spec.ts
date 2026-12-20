/**
 * Test Case: Independent customer registration, login, invalid login, and logout flows
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("Customer registration flow @master @sanity @regression @web", async ({ homePage }) => {
    const customer = RandomDataUtil.generateOpenCartCustomer();

    await test.step("1) Open the registration page", async () => {
        const registerPage = await homePage.openRegistration();
        expect(await registerPage.isRegisterPageVisible()).toBeTruthy();

        const accountPage = await registerPage.register(customer);
        expect(await accountPage.isRegistrationSuccessVisible()).toBeTruthy();
    });

    console.log("✅ Customer registration completed successfully!");
});

test("Valid customer login flow @master @sanity @regression @web", async ({ homePage }) => {
    const customer = RandomDataUtil.generateOpenCartCustomer();

    await test.step("1) Create a valid customer account for authentication", async () => {
        const registerPage = await homePage.openRegistration();
        const createdAccount = await registerPage.register(customer);
        expect(await createdAccount.isRegistrationSuccessVisible()).toBeTruthy();

        const logoutPage = await homePage.logout();
        await logoutPage.continueAfterLogout();
    });

    await test.step("2) Log in with the registered customer's credentials", async () => {
        const loginPage = await homePage.openLogin();
        expect(await loginPage.isLoginPageVisible()).toBeTruthy();

        const accountPage = await loginPage.login(customer.email, customer.password);
        expect(await accountPage.isAccountDashboardVisible()).toBeTruthy();
    });

    console.log("✅ Valid customer login completed successfully!");
});

test("Invalid customer login is rejected @master @sanity @regression @web", async ({ homePage, loginPage, page }) => {
    const invalidEmail = `missing-${Date.now()}@example.com`;

    await test.step("1) Submit invalid credentials", async () => {
        const login = await homePage.openLogin();
        expect(await login.isLoginPageVisible()).toBeTruthy();
        await login.login(invalidEmail, RandomDataUtil.getPassword());

        expect(await loginPage.hasAuthenticationWarning("No match for E-Mail Address and/or Password.")).toBeTruthy();
        await expect(page).not.toHaveURL(/customer_token=/);
    });

    console.log("✅ Invalid customer login was rejected!");
});

test("Customer logout flow @master @sanity @regression @web", async ({ homePage, page }) => {
    const customer = RandomDataUtil.generateOpenCartCustomer();

    await test.step("1) Register a customer and verify authentication", async () => {
        const registerPage = await homePage.openRegistration();
        const createdAccount = await registerPage.register(customer);
        expect(await createdAccount.isRegistrationSuccessVisible()).toBeTruthy();

        const initialLogout = await homePage.logout();
        await initialLogout.continueAfterLogout();
        const loginPage = await homePage.openLogin();
        const accountPage = await loginPage.login(customer.email, customer.password);
        expect(await accountPage.isAccountDashboardVisible()).toBeTruthy();
    });

    await test.step("2) Log out and verify unauthenticated navigation", async () => {
        const logoutPage = await homePage.logout();
        expect(await logoutPage.isLogoutSuccessVisible()).toBeTruthy();
        await logoutPage.continueAfterLogout();
        await expect(page).toHaveURL(/route=common\/home|\/upload\/(?:\?.*)?$/);
        expect(await homePage.isLogoutOptionAvailable()).toBeFalsy();
    });

    console.log("✅ Customer logout completed successfully!");
});
