import "dotenv/config";
import Ajv from "ajv";
import { expect, test } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";

test.describe("FakeStore API Schema Validation", () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const validator = new Ajv();

    test("GET - Validate product response schema @master @regression @api", async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const product = await response.json();
        const schema = DataProvider.readJson("./api/schemas/product_api_schema.json");
        const isValid = validator.validate(schema, product);
        expect(isValid, `Product schema validation errors: ${JSON.stringify(validator.errors)}`).toBeTruthy();
    });

    test("GET - Validate user response schema @master @regression @api", async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const user = await response.json();
        const schema = DataProvider.readJson("./api/schemas/user_api_schema.json");
        const isValid = validator.validate(schema, user);
        expect(isValid, `User schema validation errors: ${JSON.stringify(validator.errors)}`).toBeTruthy();
    });

    test("GET - Validate cart response schema @master @regression @api", async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const cart = await response.json();
        const schema = DataProvider.readJson("./api/schemas/cart_api_schema.json");
        const isValid = validator.validate(schema, cart);
        expect(isValid, `Cart schema validation errors: ${JSON.stringify(validator.errors)}`).toBeTruthy();
    });
});
