import test, { expect } from "@playwright/test";
const token = '159c8b5847ee3c82ab489171738be95304eedacef663078a90e1140df570e070';
const BASE_URL = "https://gorest.co.in/public/v2/users";
const headers = {
    "Authorization": `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
};
test("End to End CRUD Test  ", async ({ request }) => {
    console.log("1. Create a new User");
    const requestBody = {
        "name": "Test User" + Date.now(),
        "email": `pw${Date.now()}@example.com`,
        "gender": "female",
        "status": "active"
    };
    const responsePOST = await request.post(BASE_URL, {
        headers,
        data: requestBody
    });
    const userID = (await responsePOST.json()).id;
    expect(responsePOST.status()).toBe(201);
    const data = await responsePOST.json();
    console.log("Post Response", data);

    console.log("2. Get User");
    const responseGET = await request.get(`${BASE_URL}/${userID}`, { headers });
    expect(responseGET.status()).toBe(200);
    const dataGET = await responseGET.json();
    console.log("Get Response", dataGET);

    console.log("3. Update the created User");
    const requestBodyPUT = {
        "gender": "male",
        "status": "inactive"
    };
    const response = await request.put(`${BASE_URL}/${userID}`, {
        headers,
        data: requestBodyPUT
    });
    expect(response.status()).toBe(200);
    const dataPUT = await response.json();
    console.log("Put Response", dataPUT);

    console.log("4. Get the updated User");
    const responseGETUpdated = await request.get(`${BASE_URL}/${userID}`, { headers });
    expect(responseGETUpdated.status()).toBe(200);
    const dataGETUpdated = await responseGETUpdated.json();
    console.log("Get Updated Response", dataGETUpdated);

    console.log("5. Delete the User");
    const responseDELETE = await request.delete(`${BASE_URL}/${userID}`, { headers });
    expect(responseDELETE.status()).toBe(204);

    console.log("6. Get the deleted User");
    const responseGETDeleted = await request.get(`${BASE_URL}/${userID}`, { headers });
    expect(responseGETDeleted.status()).toBe(404);
});