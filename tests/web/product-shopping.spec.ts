/**
 * Test Case: Independent product search and add-to-cart flows
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Product search flow @master @sanity @regression @web", async ({ homePage }) => {
    const { productName } = Helper.getProductDetails();

    await test.step("1) Search for the known product", async () => {
        const searchPage = await homePage.search(productName);
        expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();
    });

    console.log("✅ Product search completed successfully!");
});

test("Add product to cart flow @master @sanity @regression @web", async ({ homePage }) => {
    const { productName, productQuantity } = Helper.getProductDetails();
    const quantity = Number(productQuantity);

    await test.step("1) Search for and open the product", async () => {
        const searchPage = await homePage.search(productName);
        expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();

        const productPage = await searchPage.openProduct(productName);
        expect(await productPage.isProductDetailsVisible(productName)).toBeTruthy();

        await productPage.addToCart(quantity);
        expect(await productPage.isSuccessAlertVisible()).toBeTruthy();

        const cartPage = await homePage.openCart();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.hasQuantity(productName, quantity)).toBeTruthy();
    });

    console.log("✅ Product was added to the cart with the expected quantity!");
});
