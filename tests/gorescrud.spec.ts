import { test, expect } from "@playwright/test";
const token = '159c8b5847ee3c82ab489171738be95304eedacef663078a90e1140df570e070';
const BASE_URL = "https://gorest.co.in/public/v2/users";
const headers = {
    "Authorization": `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
};
test("GET - Fetch all Users", async ({ request }) => {
    const response = await request.get(BASE_URL, { headers }
    );
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
});

test("POST - Create a new User", async ({ request }) => {
    const requestBody = {
        "name": "Test User" + Date.now(),
        "email": `pw${Date.now()}@example.com`,
        "gender": "female",
        "status": "active"
    };
    const response = await request.post(BASE_URL, {
        headers,
        data: requestBody
    });
    expect(response.status()).toBe(201);
    const data = await response.json();
    console.log("Post Response", data);
});
test("PUT - Update an existing User", async ({ request }) => {
   const id = '8389330';
    const requestBody = {
        "gender": "male",
        "status": "inactive"
    };
    const response = await request.put(`${BASE_URL}/${id}`, {
        headers,
        data: requestBody
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    console.log("Put Response", data);

})

test("DELETE - Delete an existing User", async ({ request }) => {
    const id = '8389330';
    
    const response = await request.delete(`${BASE_URL}/${id}`, {
        headers,
    });
    expect(response.status()).toBe(204);


})