import {
  APIResponse,
  test as base,
  request as newRequest,
} from "@playwright/test";
import fs from "fs";

type Fixtures = {
  token: string;
};

export const test = base.extend<Fixtures>({
  token: "",
  request: async ({ request, token }, use) => {
    if (fs.existsSync("tests/restful-booker/.token") === false) {
      const result: APIResponse = await request.post("/auth", {
        data: {
          username: "admin",
          password: "password123",
        },
      });

      const json = await result.json();
      token = json.token;
      fs.writeFileSync("tests/restful-booker/.token", token);
    } else {
      token = fs.readFileSync("tests/restful-booker/.token", {
        encoding: "utf-8",
      });
      // console.log(token);
    }

    const requestWithToken = await newRequest.newContext({
      extraHTTPHeaders: {
        Cookie: `token=${token}`,
      },
    });

    try {
      await use(requestWithToken); // return
    } finally {
      await requestWithToken.dispose();
    }

  },
});
