import "dotenv/config";
import { expect, test } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

test.describe("FakeStore Products API Tests", () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const CATEGORY = "electronics";

    test("GET - All products @master @sanity @api", async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status(), "Product list should return HTTP 200").toBe(200);

        const products = await response.json() as Array<Record<string, unknown>>;
        expect(Array.isArray(products), "Product response should be an array").toBeTruthy();
        expect(products.length, "Product list should not be empty").toBeGreaterThan(0);
        for (const product of products) {
            expect(typeof product.id, "Each product should have an ID").toBe("number");
            expect(typeof product.title, "Each product should have a title").toBe("string");
            expect(typeof product.price, "Each product should have a numeric price").toBe("number");
            expect(typeof product.category, "Each product should have a category").toBe("string");
            expect(typeof product.image, "Each product should have an image URL").toBe("string");
        }
    });

    test("GET - Product by ID @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace("{id}", String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Product lookup should return HTTP 200").toBe(200);

        const product = await response.json() as Record<string, unknown>;
        expect(product.id, "Returned product ID should match the requested ID").toBe(PRODUCT_ID);
        expect(typeof product.title).toBe("string");
        expect(typeof product.price).toBe("number");
        expect(typeof product.category).toBe("string");
        expect(typeof product.image).toBe("string");
    });

    test("GET - Products with limit @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace("{limit}", String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Limited product lookup should return HTTP 200").toBe(200);

        const products = await response.json() as unknown[];
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length, "Returned product count should match the requested limit").toBe(LIMIT);
    });

    for (const order of ["asc", "desc"] as const) {
        test(`GET - Products sorted ${order} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_PRODUCTS_SORTED.replace("{order}", order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status(), `Product sort (${order}) should return HTTP 200`).toBe(200);

            const products = await response.json() as Array<{ id: number }>;
            const ids = products.map(product => product.id);
            const sortedIds = [...ids].sort((first, second) => order === "asc" ? first - second : second - first);
            expect(ids, `Product IDs should be in ${order}ending order`).toEqual(sortedIds);
        });
    }

    test("GET - All product categories @master @sanity @api", async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status(), "Category lookup should return HTTP 200").toBe(200);

        const categories = await response.json() as unknown[];
        expect(Array.isArray(categories)).toBeTruthy();
        expect(categories.length, "Category list should not be empty").toBeGreaterThan(0);
        expect(categories.every(category => typeof category === "string")).toBeTruthy();
    });

    test("GET - Products by category @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace("{category}", encodeURIComponent(CATEGORY));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Category product lookup should return HTTP 200").toBe(200);

        const products = await response.json() as Array<{ category: string }>;
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length, "The selected category should contain products").toBeGreaterThan(0);
        expect(products.every(product => product.category === CATEGORY))
            .toBeTruthy();
    });

    test("POST - Create product @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expect(response.status(), "Product creation should return HTTP 201").toBe(201);

        const created = await response.json() as typeof payload & { id: number };
        expect(typeof created.id, "Created product should have an ID").toBe("number");
        expect(created).toMatchObject(payload);
    });

    test("PUT - Update product @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace("{id}", String(PRODUCT_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), "Product update should return HTTP 200").toBe(200);

        const updated = await response.json() as typeof payload & { id: number };
        expect(updated.id).toBe(PRODUCT_ID);
        expect(updated).toMatchObject(payload);
    });

    test("DELETE - Product @master @regression @api", async ({ request }) => {
        const route = Routes.DELETE_PRODUCT.replace("{id}", String(PRODUCT_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), "Product deletion should return HTTP 200").toBe(200);

        const deleted = await response.json() as { id?: number } | null;
        if (deleted && typeof deleted === "object" && "id" in deleted) {
            expect(deleted.id).toBe(PRODUCT_ID);
        }
    });

    test("Product CRUD workflow @master @regression @api", async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createPayload });
        expect(createResponse.status(), "Workflow create should return HTTP 201").toBe(201);
        const created = await createResponse.json() as typeof createPayload & { id: number };
        expect(typeof created.id).toBe("number");
        expect(created).toMatchObject(createPayload);

        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace("{id}", String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status(), "Workflow update should return HTTP 200").toBe(200);
        const updated = await updateResponse.json() as typeof updatePayload & { id: number };
        expect(updated.id).toBe(created.id);
        expect(updated).toMatchObject(updatePayload);

        const deleteRoute = Routes.DELETE_PRODUCT.replace("{id}", String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status(), "Workflow delete should return HTTP 200").toBe(200);
    });
});
