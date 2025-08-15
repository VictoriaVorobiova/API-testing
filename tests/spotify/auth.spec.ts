import { expect } from "@playwright/test";
import { test } from "./fixtures-spotify";


test("get show, should be valid", async ({ request, token }) => {
    const response = await request.get(
        "/v1/shows/5irr31yTD3iz662argvKgm",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    expect(response.status()).toBe(200);
    const json = await response.json();
});

test("get playlist, should be valid", async ({ request, token }) => {
    const response = await request.get(
        "/v1/playlists/3cEYpjA9oz9GiPac4AsH4n",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    expect(response.status()).toBe(200);
    const json = await response.json();
});


test("create playlist, should be valid", async ({ request, token }) => {
    const response = await request.post(
        "/v1/users/31n3oi7ssfpbjllus4lb4ihridt4/playlists",
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type":"application/json"
            },
            data: {
                "name": "New Playlist",
                "description": "New playlist description",
                "public": false
            },
        }
    );

    expect(response.status()).toBe(201);
    const json = await response.json();
    console.log(json);
});

