/**
 * Test Case: End-to-end OpenCart customer shopping journey
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("End-to-end registration, re-login, search, and cart flow @master @sanity @regression @web @e2e", async ({ homePage }) => {
    const customer = RandomDataUtil.generateOpenCartCustomer();
    const { productName, productQuantity } = Helper.getProductDetails();
    const quantity = Number(productQuantity);
    let expectedUnitPrice = 602;

    await test.step("1) Register a dynamically generated customer", async () => {
        const registerPage = await homePage.openRegistration();
        expect(await registerPage.isRegisterPageVisible()).toBeTruthy();

        const account = await registerPage.register(customer);
        expect(await account.isRegistrationSuccessVisible()).toBeTruthy();
    });

    await test.step("2) Log out after successful registration", async () => {
        const account = await homePage.logout();
        expect(await account.isLogoutSuccessVisible()).toBeTruthy();
        await account.continueAfterLogout();
    });

    await test.step("3) Re-login using the generated credentials", async () => {
        const loginPage = await homePage.openLogin();
        expect(await loginPage.isLoginPageVisible()).toBeTruthy();

        const account = await loginPage.login(customer.email, customer.password);
        expect(await account.isAccountDashboardVisible()).toBeTruthy();
    });

    await test.step("4) Search for and open the known product", async () => {
        const searchPage = await homePage.search(productName);
        expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();

        const productPage = await searchPage.openProduct(productName);
        expect(await productPage.isProductDetailsVisible(productName)).toBeTruthy();

        await productPage.addToCart(quantity);
        expect(await productPage.isSuccessAlertVisible()).toBeTruthy();
    });

    await test.step("5) Validate product quantity, price, and cart total", async () => {
        const cartPage = await homePage.openCart();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.hasQuantity(productName, quantity)).toBeTruthy();
        expect(await cartPage.hasPriceAndApplicableTotal(quantity, expectedUnitPrice)).toBeTruthy();
    });

    console.log("✅ End-to-end shopping journey completed successfully!");
});
