import { test as base, expect, request as newRequest } from "@playwright/test";
import fs from "fs";
import { request } from "http";

type Fixtures = {
    token: string;
};

export const test = base.extend<Fixtures>({
    token: async ({ request }, use) => { 
        const response = await request.post(
                'https://accounts.spotify.com/api/token',
                {
                    form: {
                        grant_type: "client_credentials",
                    },
                    headers: {
                        Authorization: 
                        "Basic " + 
                        Buffer.from(
                            process.env.CLIENT_ID + ":" +
                            process.env.CLIENT_SECRET
                        ).toString("base64"),
                        
                    },
                });
                expect(response.status()).toBe(200);
                const token = (await response.json()).access_token;
                expect(token).toBeDefined();
                await use(token);
    }
})