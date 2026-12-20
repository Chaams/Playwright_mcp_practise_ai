import "dotenv/config";
import { expect, test } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

test.describe("FakeStore Carts API Tests", () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || "2019-12-10";
    const END_DATE = process.env.END_DATE || "2020-10-10";

    test("GET - All carts @master @sanity @api", async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status(), "Cart list should return HTTP 200").toBe(200);

        const carts = await response.json() as Array<{ id: number; userId: number; products: unknown[] }>;
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length, "Cart list should not be empty").toBeGreaterThan(0);
        for (const cart of carts) {
            expect(typeof cart.id).toBe("number");
            expect(typeof cart.userId).toBe("number");
            expect(Array.isArray(cart.products)).toBeTruthy();
        }
    });

    test("GET - Cart by ID @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Cart lookup should return HTTP 200").toBe(200);

        const cart = await response.json() as { id: number; userId: number; products: unknown[] };
        expect(cart.id, "Returned cart ID should match the requested ID").toBe(CART_ID);
        expect(typeof cart.userId).toBe("number");
        expect(Array.isArray(cart.products)).toBeTruthy();
    });

    test("GET - Carts by date range @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace("{startdate}", encodeURIComponent(START_DATE))
            .replace("{enddate}", encodeURIComponent(END_DATE));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Date-filtered carts should return HTTP 200").toBe(200);

        const carts = await response.json() as Array<{ date: string }>;
        expect(Array.isArray(carts)).toBeTruthy();
        for (const cart of carts) {
            const date = new Date(cart.date).toISOString().slice(0, 10);
            expect(date >= START_DATE && date <= END_DATE, `Cart date ${date} should be within the requested range`)
                .toBeTruthy();
        }
    });

    test("GET - Carts for a user @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_USER_CART.replace("{userId}", String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "User cart lookup should return HTTP 200").toBe(200);

        const carts = await response.json() as Array<{ userId: number }>;
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.every(cart => cart.userId === USER_ID), "Every returned cart should belong to the requested user")
            .toBeTruthy();
    });

    test("GET - Carts with limit @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace("{limit}", String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Limited cart lookup should return HTTP 200").toBe(200);

        const carts = await response.json() as unknown[];
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length, "Returned cart count should match the requested limit").toBe(LIMIT);
    });

    for (const order of ["asc", "desc"] as const) {
        test(`GET - Carts sorted ${order} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_CARTS_SORTED.replace("{order}", order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status(), `Cart sort (${order}) should return HTTP 200`).toBe(200);

            const carts = await response.json() as Array<{ id: number }>;
            const ids = carts.map(cart => cart.id);
            const sortedIds = [...ids].sort((first, second) => order === "asc" ? first - second : second - first);
            expect(ids, `Cart IDs should be in ${order}ending order`).toEqual(sortedIds);
        });
    }

    test("POST - Create cart @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status(), "Cart creation should return HTTP 201").toBe(201);

        const created = await response.json() as typeof payload & { id: number };
        expect(typeof created.id).toBe("number");
        expect(created.userId).toBe(payload.userId);
        expect(created.products).toEqual(payload.products);
    });

    test("PUT - Update cart @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const originalQuantity = payload.products[0].quantity;
        const updatedPayload = {
            ...payload,
            products: [{ ...payload.products[0], quantity: originalQuantity === 1 ? 2 : 1 }],
        };
        const route = Routes.UPDATE_CART.replace("{id}", String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: updatedPayload });
        expect(response.status(), "Cart update should return HTTP 200").toBe(200);

        const updated = await response.json() as typeof updatedPayload & { id: number };
        expect(updated.id).toBe(CART_ID);
        expect(updated.userId).toBe(updatedPayload.userId);
        expect(updated.products).toEqual(updatedPayload.products);
    });

    test("DELETE - Cart @master @regression @api", async ({ request }) => {
        const route = Routes.DELETE_CART.replace("{id}", String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), "Cart deletion should return HTTP 200").toBe(200);

        const deleted = await response.json() as { id?: number } | null;
        if (deleted && typeof deleted === "object" && "id" in deleted) {
            expect(deleted.id).toBe(CART_ID);
        }
    });

    test("Cart CRUD workflow @master @regression @api", async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });
        expect(createResponse.status(), "Workflow create should return HTTP 201").toBe(201);
        const created = await createResponse.json() as typeof createPayload & { id: number };
        expect(typeof created.id).toBe("number");
        expect(created.userId).toBe(createPayload.userId);
        expect(created.products).toEqual(createPayload.products);

        const quantity = created.products[0].quantity;
        const updatePayload = {
            ...createPayload,
            products: [{ ...createPayload.products[0], quantity: quantity === 1 ? 2 : 1 }],
        };
        const updateRoute = Routes.UPDATE_CART.replace("{id}", String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status(), "Workflow update should return HTTP 200").toBe(200);
        const updated = await updateResponse.json() as typeof updatePayload & { id: number };
        expect(updated.id).toBe(created.id);
        expect(updated.products).toEqual(updatePayload.products);

        const deleteRoute = Routes.DELETE_CART.replace("{id}", String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status(), "Workflow delete should return HTTP 200").toBe(200);
    });
});
