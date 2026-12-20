# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/users.spec.ts >> FakeStore Users API Tests >> PUT - Update user @master @regression @api
- Location: tests/api/users.spec.ts:65:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: undefined
```

# Test source

```ts
  1   | import "dotenv/config";
  2   | import { expect, test } from "@playwright/test";
  3   | import { Routes } from "../../api/endpoints/routes";
  4   | import { RandomDataUtil } from "../../utils/dataGenerator";
  5   | 
  6   | test.describe("FakeStore Users API Tests", () => {
  7   |     const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  8   |     const USER_ID = Number(process.env.USER_ID ?? 1);
  9   |     const LIMIT = Number(process.env.LIMIT ?? 3);
  10  | 
  11  |     test("GET - All users @master @sanity @api", async ({ request }) => {
  12  |         const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
  13  |         expect(response.status(), "User list should return HTTP 200").toBe(200);
  14  | 
  15  |         const users = await response.json() as Array<{ id: number }>;
  16  |         expect(Array.isArray(users)).toBeTruthy();
  17  |         expect(users.length, "User list should not be empty").toBeGreaterThan(0);
  18  |         expect(users.every(user => typeof user.id === "number")).toBeTruthy();
  19  |     });
  20  | 
  21  |     test("GET - User by ID @master @sanity @api", async ({ request }) => {
  22  |         const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));
  23  |         const response = await request.get(`${BASE_URL}${route}`);
  24  |         expect(response.status(), "User lookup should return HTTP 200").toBe(200);
  25  | 
  26  |         const user = await response.json() as { id: number; email: string; username: string };
  27  |         expect(user.id, "Returned user ID should match the requested ID").toBe(USER_ID);
  28  |         expect(typeof user.email).toBe("string");
  29  |         expect(typeof user.username).toBe("string");
  30  |     });
  31  | 
  32  |     test("GET - Users with limit @master @sanity @api", async ({ request }) => {
  33  |         const route = Routes.GET_USERS_WITH_LIMIT.replace("{limit}", String(LIMIT));
  34  |         const response = await request.get(`${BASE_URL}${route}`);
  35  |         expect(response.status(), "Limited user lookup should return HTTP 200").toBe(200);
  36  | 
  37  |         const users = await response.json() as unknown[];
  38  |         expect(Array.isArray(users)).toBeTruthy();
  39  |         expect(users.length, "Returned user count should match the requested limit").toBe(LIMIT);
  40  |     });
  41  | 
  42  |     for (const order of ["asc", "desc"] as const) {
  43  |         test(`GET - Users sorted ${order} @master @sanity @api`, async ({ request }) => {
  44  |             const route = Routes.GET_USERS_SORTED.replace("{order}", order);
  45  |             const response = await request.get(`${BASE_URL}${route}`);
  46  |             expect(response.status(), `User sort (${order}) should return HTTP 200`).toBe(200);
  47  | 
  48  |             const users = await response.json() as Array<{ id: number }>;
  49  |             const ids = users.map(user => user.id);
  50  |             const sortedIds = [...ids].sort((first, second) => order === "asc" ? first - second : second - first);
  51  |             expect(ids, `User IDs should be in ${order}ending order`).toEqual(sortedIds);
  52  |         });
  53  |     }
  54  | 
  55  |     test("POST - Create user @master @regression @api", async ({ request }) => {
  56  |         const payload = RandomDataUtil.generateUserPayload();
  57  |         const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
  58  |         expect(response.status(), "User creation should return HTTP 201").toBe(201);
  59  | 
  60  |         const created = await response.json() as typeof payload & { id: number };
  61  |         expect(typeof created.id).toBe("number");
  62  |         expect(created).toMatchObject(payload);
  63  |     });
  64  | 
  65  |     test("PUT - Update user @master @regression @api", async ({ request }) => {
  66  |         const payload = RandomDataUtil.generateUserUpdatePayload();
  67  |         const route = Routes.UPDATE_USER.replace("{id}", String(USER_ID));
  68  |         const response = await request.put(`${BASE_URL}${route}`, { data: payload });
  69  |         expect(response.status(), "User update should return HTTP 200").toBe(200);
  70  | 
  71  |         const updated = await response.json() as typeof payload & { id: number };
> 72  |         expect(updated.id).toBe(USER_ID);
      |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  73  |         expect(updated).toMatchObject(payload);
  74  |     });
  75  | 
  76  |     test("DELETE - User @master @regression @api", async ({ request }) => {
  77  |         const route = Routes.DELETE_USER.replace("{id}", String(USER_ID));
  78  |         const response = await request.delete(`${BASE_URL}${route}`);
  79  |         expect(response.status(), "User deletion should return HTTP 200").toBe(200);
  80  | 
  81  |         const deleted = await response.json() as { id?: number } | null;
  82  |         if (deleted && typeof deleted === "object" && "id" in deleted) {
  83  |             expect(deleted.id).toBe(USER_ID);
  84  |         }
  85  |     });
  86  | 
  87  |     test("User CRUD workflow @master @regression @api", async ({ request }) => {
  88  |         const createPayload = RandomDataUtil.generateUserPayload();
  89  |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
  90  |         expect(createResponse.status(), "Workflow create should return HTTP 201").toBe(201);
  91  |         const created = await createResponse.json() as typeof createPayload & { id: number };
  92  |         expect(typeof created.id).toBe("number");
  93  |         expect(created).toMatchObject(createPayload);
  94  | 
  95  |         const updatePayload = RandomDataUtil.generateUserUpdatePayload();
  96  |         const updateRoute = Routes.UPDATE_USER.replace("{id}", String(created.id));
  97  |         const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
  98  |         expect(updateResponse.status(), "Workflow update should return HTTP 200").toBe(200);
  99  |         const updated = await updateResponse.json() as typeof updatePayload & { id: number };
  100 |         expect(updated.id).toBe(created.id);
  101 |         expect(updated).toMatchObject(updatePayload);
  102 | 
  103 |         const deleteRoute = Routes.DELETE_USER.replace("{id}", String(created.id));
  104 |         const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  105 |         expect(deleteResponse.status(), "Workflow delete should return HTTP 200").toBe(200);
  106 |     });
  107 | });
  108 | 
```