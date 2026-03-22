import { test, expect } from '@playwright/test';
const CLIENT_ID = '40dcceeff32548a4b8573a04c3b5fb9b';
const CLIENT_SECRET = 'a17b671526db4a5aaaeb7587d72acf5f';
const grantType = '';

let accessToken: string;

test.beforeEach(async ({ request }) => {
    const response = await request.post("https://accounts.spotify.com/api/token", {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        form: {
            'grant_type': 'client_credentials',
            'client_id': CLIENT_ID,
            'client_secret': CLIENT_SECRET
        }

    })
    expect(response.status()).toBe(200)
    const data = await response.json();
    console.log("Reponse for Token API", data);
    accessToken = data.access_token;
    console.log("Token is ----" + accessToken)



});

test("Get Albums", async ({ request }) => {
    const response = await request.get("https://api.spotify.com/v1/4aawyAB9vmqN3uQ7FjRGTy", {
        headers: {
            "Authorization": `Bearer ${accessToken}`
        }

    })
    expect(response.status()).toBe(403);
    const data=await response.text();
    console.log(data);
})