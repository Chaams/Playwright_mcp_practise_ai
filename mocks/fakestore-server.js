/**
 * Minimal local stand-in for https://fakestoreapi.com, for environments where
 * the real API refuses connections (it answers 403 to GitHub-hosted runners).
 *
 * Enabled with API_MOCK=true: playwright.config.ts then starts this server.
 * Like the real API, it is stateless: POST, PUT and DELETE never change the data.
 * All records are invented. Passing against it validates the test code,
 * NOT the behaviour of the real API.
 */
const http = require("http");

const PORT = Number(process.env.API_MOCK_PORT || 3100);

// Public demo account, identical to the one in .env.example.
const LOGIN = { username: "mor_2314", password: "83r5^_" };

const CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing"];

const products = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Mock product ${i + 1}`,
    price: 10.5 + i,
    description: `Description of mock product ${i + 1}`,
    category: CATEGORIES[i % CATEGORIES.length],
    image: `https://example.com/images/${i + 1}.png`,
    rating: { rate: 4.2, count: 100 + i },
}));

const users = Array.from({ length: 5 }, (_, i) => ({
    address: {
        geolocation: { lat: "36.8065", long: "10.1815" },
        city: "Mock City",
        street: "Mock Street",
        number: i + 1,
        zipcode: "1000",
    },
    id: i + 1,
    email: `user${i + 1}@example.com`,
    username: `mock_user_${i + 1}`,
    password: "mock-password",
    name: { firstname: "Mock", lastname: `User${i + 1}` },
    phone: "1-000-000-0000",
    __v: 0,
}));

// The last two carts fall outside the default START_DATE / END_DATE range.
const CART_DATES = ["2020-01-15", "2020-02-20", "2020-03-01", "2019-11-01", "2021-01-01"];
const carts = CART_DATES.map((date, i) => ({
    id: i + 1,
    userId: (i % 3) + 1,
    date: `${date}T00:00:00.000Z`,
    products: [{ productId: i + 1, quantity: i + 1 }],
    __v: 0,
}));

const collections = { products, users, carts };

function applyQuery(items, query) {
    let result = [...items];
    const start = query.get("startdate");
    const end = query.get("enddate");
    if (start) result = result.filter(item => item.date.slice(0, 10) >= start);
    if (end) result = result.filter(item => item.date.slice(0, 10) <= end);
    if (query.get("sort") === "desc") result.reverse();
    if (query.get("limit")) result = result.slice(0, Number(query.get("limit")));
    return result;
}

function route(method, url, body) {
    const [resource, id, value] = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);

    if (method === "POST" && resource === "auth" && id === "login") {
        return body.username === LOGIN.username && body.password === LOGIN.password
            ? [201, { token: "mock-token" }]
            : [401, "username or password is incorrect"];
    }

    const items = Object.hasOwn(collections, resource ?? "") ? collections[resource] : undefined;
    if (!items) return [404, { message: "Not found" }];

    if (method === "GET") {
        if (!id) return [200, applyQuery(items, url.searchParams)];
        if (resource === "products" && id === "categories") return [200, CATEGORIES];
        if (resource === "products" && id === "category") {
            return [200, applyQuery(items.filter(item => item.category === value), url.searchParams)];
        }
        if (resource === "carts" && id === "user") {
            return [200, applyQuery(items.filter(item => item.userId === Number(value)), url.searchParams)];
        }
    }

    if (method === "POST" && !id) {
        const newId = items.length + 1;
        return [201, resource === "users" ? { id: newId } : { ...body, id: newId }];
    }

    if (/^\d+$/.test(id ?? "") && value === undefined) {
        const found = items.find(item => item.id === Number(id)) ?? null;
        if (method === "GET" || method === "DELETE") return [200, found];
        if (method === "PUT") return [200, { ...body, id: Number(id) }];
    }

    return [404, { message: "Not found" }];
}

http.createServer((request, response) => {
    let raw = "";
    request.on("data", chunk => (raw += chunk));
    request.on("end", () => {
        let status, payload;
        try {
            [status, payload] = route(
                request.method,
                new URL(request.url, `http://127.0.0.1:${PORT}`),
                raw ? JSON.parse(raw) : {},
            );
        } catch {
            [status, payload] = [400, { message: "Invalid request" }];
        }
        const isText = typeof payload === "string";
        response.writeHead(status, { "Content-Type": isText ? "text/html; charset=utf-8" : "application/json" });
        response.end(isText ? payload : JSON.stringify(payload));
    });
}).listen(PORT, "127.0.0.1", () => console.log(`FakeStore mock listening on http://127.0.0.1:${PORT}`));
