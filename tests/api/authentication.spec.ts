import "dotenv/config";
import { expect, test } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";

test.describe("FakeStore Authentication API Tests", () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.API_USERNAME || "";
    const PASSWORD = process.env.API_PASSWORD || "";

    test("POST - Successful login @master @sanity @api", async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD },
        });

        expect(response.status(), "Valid credentials should return HTTP 201").toBe(201);
        const body = await response.json() as { token?: unknown };
        expect(typeof body.token, "The response token should be a string").toBe("string");
        expect((body.token as string).length, "The response token should not be empty").toBeGreaterThan(0);
    });

    test("POST - Invalid login @master @regression @api", async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: "invalid_user", password: "invalid_password" },
        });

        expect(response.status(), "Invalid credentials should return HTTP 401").toBe(401);
        expect(await response.text(), "The API should explain why authentication failed")
            .toBe("username or password is incorrect");
    });
});
