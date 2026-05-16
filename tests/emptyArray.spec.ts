import {expect, test} from "@playwright/test";
let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API', () => {
    type User = {
        id: number;
        name: string;
        email: string;
        phone: string;
    }

test('all users: should return empty array when no users', async ({ request }) => {
    const response = await request.get(`${baseURL}`);
    const users: User[] = await response.json()
    for (let i = 0; i < users.length; i++) {
        await request.delete(`${baseURL}/${users[i].id}`);
    }
    const afterDeleteResponse = await request.get(`${baseURL}`);
    const afterDeleteResponseJson = await afterDeleteResponse.json()
    expect(afterDeleteResponseJson.length).toBe(0);
    expect(afterDeleteResponseJson).toBeInstanceOf(Array);
})
})