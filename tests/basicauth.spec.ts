import { test, expect } from '@playwright/test';

test.describe('Basic Authentication', () => {
    test('should authenticate with valid credentials', async ({ request }) => {
        const username = 'admin';
        const password = 'admin';
        const credentials = Buffer.from(`${username}:${password}`).toString('base64');
        const response = await request.get('https://the-internet.herokuapp.com/basic_auth', {
            headers: {
                Authorization: `Basic ${credentials}`,
            },
        });
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        console.log(responseBody);
        expect(responseBody).toContain('Congratulations! You must have the proper credentials.');
    });
}); 