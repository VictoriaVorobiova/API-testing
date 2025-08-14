import { expect } from "@playwright/test";
import { test } from "./booker-fixtures";
import Joi, { isSchema } from "joi";

test("RB-0001 get all booking IDs, should return 200 OK with valid JSON schema",
    {
        tag: ["@smoke", "@regression"],
    },
    async ({ request }) => {
        const result = await request.get("/booking");

        // status code 200
        expect(result.status()).toBe(200);

        // JSON schema is valid
        const json = await result.json();
        const schemaBooking = Joi.array().min(1);
        const validationResult = schemaBooking.validate(json);
        expect(validationResult.error).toBeUndefined();
    });

test('RB-0002 get booking by ID, 200 OK with valid JSON schema',
    {
        tag: ["@smoke", "@regression"],
    },
    async ({ request }) => {
        // Precondition: Create booking
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(200);
        const bookingid = (await result.json()).bookingid;
        expect(bookingid).toBeDefined();

        // get booking by ID
        const getBookingIds = await request.get(`/booking/${bookingid}`);
        // status code 200 
        expect(getBookingIds.status()).toBe(200);
        // JSON schema is valid
        const json = await result.json();
        // console.log(json);
        const bookingIdSchema = Joi.object({
            bookingid: Joi.number().required(),
            booking: Joi.object({
                firstname: Joi.string().required(),
                lastname: Joi.string().required(),
                totalprice: Joi.number().required(),
                depositpaid: Joi.boolean().required(),
                bookingdates: Joi.object({
                    checkin: Joi.date().required(),
                    checkout: Joi.date().required()
                }).required(),
                additionalneeds: Joi.string().required(),
            }).required()


        });
        const validationResult = bookingIdSchema.validate(json);
        expect(validationResult.error).toBeUndefined();

        // Postcondition: Delete booking
        const deleteBooking = await request.delete(`/booking/${bookingid}`);
        expect(deleteBooking.status()).toBe(201);
    });

const testData = [
    {
        testId: "RB-0003",
        params: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 50,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2022-01-01",
                "checkout": "2023-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    },
    {
        testId: "RB-0004",
        params: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 50,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2022-01-01",
                "checkout": "2023-01-01"

            },
            "additionalneeds": "Breakfast"
        }
    }
];

for (const { testId, params } of testData) {
    test(`${testId} create booking, should return 200 and valid JSON schema`,
        {
            tag: ["@smoke", "@regression"],
        },
        async ({ request }) => {
            const result = await request.post('/booking', {
                data: params,
            });
            // status code 200
            expect(result.status()).toBe(200);
            const bookingid = (await result.json()).bookingid;
            expect(bookingid).toBeDefined();

            // JSON schema is valid
            const json = await result.json();
            // console.log(json);
            const bookingSchema = Joi.object({
                bookingid: Joi.number().required(),
                booking: Joi.object({
                    firstname: Joi.string().required(),
                    lastname: Joi.string().required(),
                    totalprice: Joi.number().required(),
                    depositpaid: Joi.boolean().required(),
                    bookingdates: Joi.object({
                        checkin: Joi.date().required(),
                        checkout: Joi.date().required()
                    }).required(),
                    additionalneeds: Joi.string().required(),
                }).required()


            });
            const validationResult = bookingSchema.validate(json);
            expect(validationResult.error).toBeUndefined();

            // Postcondition: Delete booking
            const deleteBooking = await request.delete(`/booking/${bookingid}`);
            expect(deleteBooking.status()).toBe(201);
        });
};

test('RB-0005 create booking, should return required headers',
    {
        tag: ["@regression"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        const expectedHeaders = {
            'content-length': '',
            'content-type': '',
            date: '',
            etag: '',
            server: ''
        };

        expect(result.status()).toBe(200);

        const bookingid = (await result.json()).bookingid;
        expect(bookingid).toBeDefined();

        const headers = result.headers();
        console.log("");
        for (const keys in expectedHeaders) {
            expect(headers[keys]).toBeDefined();
        }
        // Postcondition: Delete booking
        const deleteBooking = await request.delete(`/booking/${bookingid}`);
        expect(deleteBooking.status()).toBe(201);

    });

test('RB-0006 update booking by ID, 200 OK with valid JSON schema',
    {
        tag: ["@smoke", "@regression"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(200);

        const bookingid = (await result.json()).bookingid;
        expect(bookingid).toBeDefined();

        const updateResult = await request.put(`/booking/${bookingid}`, {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(updateResult.status()).toBe(200);

        // JSON schema is valid
        const json = await result.json();
        // console.log(json);
        const bookingSchema = Joi.object({
            bookingid: Joi.number().required(),
            booking: Joi.object({
                firstname: Joi.string().required(),
                lastname: Joi.string().required(),
                totalprice: Joi.number().required(),
                depositpaid: Joi.boolean().required(),
                bookingdates: Joi.object({
                    checkin: Joi.date().required(),
                    checkout: Joi.date().required()
                }).required(),
                additionalneeds: Joi.string().required(),
            }).required()


        });
        const validationResult = bookingSchema.validate(json);
        expect(validationResult.error).toBeUndefined();

        // Postcondition: Delete booking
        const deleteBooking = await request.delete(`/booking/${bookingid}`);
        expect(deleteBooking.status()).toBe(201);

    });

test('RB-0007 update booking by ID with a partial payload, 200 OK with valid JSON schema',
    {
        tag: ["@regression"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(200);

        const bookingid = (await result.json()).bookingid;
        expect(bookingid).toBeDefined();

        const updateResult = await request.patch(`/booking/${bookingid}`, {
            data: {
                "firstname": "Alex",
                "lastname": "Tarantino"
            },

        });
        expect(updateResult.status()).toBe(200);

        // JSON schema is valid
        const json = await result.json();
        // console.log(json);
        const bookingSchema = Joi.object({
            bookingid: Joi.number().required(),
            booking: Joi.object({
                firstname: Joi.string().required(),
                lastname: Joi.string().required(),
                totalprice: Joi.number().required(),
                depositpaid: Joi.boolean().required(),
                bookingdates: Joi.object({
                    checkin: Joi.date().required(),
                    checkout: Joi.date().required()
                }).required(),
                additionalneeds: Joi.string().required(),
            }).required()


        });
        const validationResult = bookingSchema.validate(json);
        expect(validationResult.error).toBeUndefined();

        // Postcondition: Delete booking
        const deleteBooking = await request.delete(`/booking/${bookingid}`);
        expect(deleteBooking.status()).toBe(201);

    });

test('RB-0008 deletes a booking, 201 OK',
    {
        tag: ["@regression"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(200);

        const bookingid = (await result.json()).bookingid;
        expect(bookingid).toBeDefined();

        const deleteBooking = await request.delete(`/booking/${bookingid}`);
        expect(deleteBooking.status()).toBe(201);

    });

test('RB-0009 сreate booking with incomplete request body, should return 500',
    {
        tag: ["@negative"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(500);


    });

test('RB-0010 create booking with an existing name',
    {
        tag: ["@negative"],
    },
    async ({ request }) => {
        const result = await request.post('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(200);
        const duplicateCreateResponse = await request.post(`/booking`, {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(duplicateCreateResponse.status()).toBe(200);
        // TODO: Needs clarification expected status code for duplicate? should be 409


    });

test('RB-0011 create booking with unsupported method (PUT instead of POST), should return 404',
    {
        tag: ["@negative"],
    },
    async ({ request }) => {
        const result = await request.put('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(404);


    });

test('RB-0012 Create booking with invalid parameter values (data types string instead of number), should return 404',
    {
        tag: ["@negative"],
    },
    async ({ request }) => {
        const result = await request.put('/booking', {
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": "111", // string instead of number
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            },

        });
        expect(result.status()).toBe(404);


    });

test('RB-0013 update booking - partial payload with invalid ID format - return 403 ',
    {
        tag: ["@negative"],
    },
    async ({ request }) => {
        const updateResult = await request.patch(`/booking/abc`, {
            data: {
                "firstname": "Alex",
                "lastname": "Tarantino"
            },

        });
        expect(updateResult.status()).toBe(405);
        // TODO:  Needs clarification expected status code for invalid ID format?
    });