import "dotenv/config";
import { expect, test } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

test.describe("FakeStore Users API Tests", () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test("GET - All users @master @sanity @api", async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status(), "User list should return HTTP 200").toBe(200);

        const users = await response.json() as Array<{ id: number }>;
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length, "User list should not be empty").toBeGreaterThan(0);
        expect(users.every(user => typeof user.id === "number")).toBeTruthy();
    });

    test("GET - User by ID @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "User lookup should return HTTP 200").toBe(200);

        const user = await response.json() as { id: number; email: string; username: string };
        expect(user.id, "Returned user ID should match the requested ID").toBe(USER_ID);
        expect(typeof user.email).toBe("string");
        expect(typeof user.username).toBe("string");
    });

    test("GET - Users with limit @master @sanity @api", async ({ request }) => {
        const route = Routes.GET_USERS_WITH_LIMIT.replace("{limit}", String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), "Limited user lookup should return HTTP 200").toBe(200);

        const users = await response.json() as unknown[];
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length, "Returned user count should match the requested limit").toBe(LIMIT);
    });

    for (const order of ["asc", "desc"] as const) {
        test(`GET - Users sorted ${order} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_USERS_SORTED.replace("{order}", order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status(), `User sort (${order}) should return HTTP 200`).toBe(200);

            const users = await response.json() as Array<{ id: number }>;
            const ids = users.map(user => user.id);
            const sortedIds = [...ids].sort((first, second) => order === "asc" ? first - second : second - first);
            expect(ids, `User IDs should be in ${order}ending order`).toEqual(sortedIds);
        });
    }

    test("POST - Create user @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status(), "User creation should return HTTP 201").toBe(201);

        const created = await response.json() as { id: number };
        expect(Number.isInteger(created.id), "Create response should contain an integer user ID").toBeTruthy();
    });

    test("PUT - Update user @master @regression @api", async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace("{id}", String(USER_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), "User update should return HTTP 200").toBe(200);

        const updated = await response.json() as typeof payload;
        expect(updated).toMatchObject(payload);
    });

    test("DELETE - User @master @regression @api", async ({ request }) => {
        const route = Routes.DELETE_USER.replace("{id}", String(USER_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), "User deletion should return HTTP 200").toBe(200);

        const deleted = await response.json() as { id?: number } | null;
        if (deleted && typeof deleted === "object" && "id" in deleted) {
            expect(deleted.id).toBe(USER_ID);
        }
    });

    test("User CRUD workflow @master @regression @api", async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
        expect(createResponse.status(), "Workflow create should return HTTP 201").toBe(201);
        const created = await createResponse.json() as { id: number };
        expect(Number.isInteger(created.id), "Create response should contain an integer user ID").toBeTruthy();

        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace("{id}", String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status(), "Workflow update should return HTTP 200").toBe(200);
        const updated = await updateResponse.json() as typeof updatePayload;
        expect(updated).toMatchObject(updatePayload);

        const deleteRoute = Routes.DELETE_USER.replace("{id}", String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status(), "Workflow delete should return HTTP 200").toBe(200);
    });
});
