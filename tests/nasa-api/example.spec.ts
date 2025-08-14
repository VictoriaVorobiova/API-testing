import { test, expect } from '@playwright/test';
import { count } from 'console';

const API_KEY = "JzaeM8dMrWZzUG3ZdpLQa2epUNbO13aSFosayUY4";

test('STS-001 retrieve image by date, image should appear',
  {
    tag: ["@smoke", "@regression"], 
    annotation: {
      type: "description",
      description: "The date of the APOD image to retrieve",
    },
  }, 
  async ({ request }) => {
    const params_date = {
      api_key: API_KEY,
      date: "2025-08-01",      
    }
  const response = await request.get(`/planetary/apod`, {
    params: params_date,
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('title');

  const headers = await response.headers();
  expect(headers['x-ratelimit-limit']).toBe("4000");
});


test('STS-002 get APOD list beginning at start date',
  {
    tag: ["@smoke", "@regression"], 
    annotation: {
      type: "description",
      description: "The start of a date range, when requesting date for a range of dates.",
    },
  },  
  async ({ request }) => {
    const params_start_date = {
      api_key: API_KEY,
      start_date: "2025-02-01",      
    }
  const response = await request.get(`/planetary/apod`, {
    params: params_start_date,
  });
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  for (const item of body) {
    expect(item).toHaveProperty('title');
    expect(typeof item.title).toBe('string');
  } 
  
  const header = await response.headers();
  expect(Number(header['x-ratelimit-remaining'])).toBeLessThan(4000);

});

test('STS-003 get images until specific end date', 
  {
    tag: ["@smoke"], 
    annotation: {
      type: "description",
      description: "The end of the date range, when used with start_date.",
    },
  }, 
  async ({ request }) => {
    const params_end_date = {
      api_key: API_KEY,
      start_date: "2025-08-08",
      end_date: "2025-08-11",
    }
  const response = await request.get(`/planetary/apod`, {
    params: params_end_date,
  });
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  for (const item of body) {
    expect(item).toHaveProperty('date');
    expect(typeof item.date).toBe('string');
  } 
  
  // const headers = await response.headers();
  // expect(headers['content-type']).toBe('application/json');

});

test('STS-004 get random images by count', 
  {
    tag: ["@smoke", "@regression"], 
    annotation: {
      type: "description",
      description: "If this is specified then count randomly chosen images will be returned.",
    },
  },
  async ({ request }) => {
    const params_count = {
      api_key: API_KEY,
      count: 3,      
    }
  const response = await request.get(`/planetary/apod`, {
    params: params_count,
  });
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  // перевірка кількості елементів
  expect(Array.isArray(body)).toBeTruthy();
  expect(body).toHaveLength(params_count.count);

  for (const item of body) {
    expect(item).toHaveProperty('explanation');
    expect(typeof item.explanation).toBe('string');
  } 
  
  const headers = await response.headers();
  expect(headers['content-type']).toBe('application/json');

});

test('STS-005 get video thumbnail when thumbs true', 
  {
    tag: ["@smoke"], 
    annotation: {
      type: "description",
      description: "Return the URL of video thumbnail. If an APOD is not a video, this parameter is ignored.",
    },
  },
  async ({ request }) => {
    const params_thumbs = {
      api_key: API_KEY,
      thumbs: "True",      
    }
  const response = await request.get(`/planetary/apod`, {
    params: params_thumbs,      
  });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('service_version');

  const headers = response.headers();
  expect(headers['x-ratelimit-limit']).toBe("4000");
});



const testData = [
    {
      testId: "STS-006",
      params: {
      api_key: API_KEY,
      count: 3,
      thumbs: "True",
      },
    },
    {
      testId: "STS-007",
      params: {
      api_key: API_KEY,
      count: 2,
      thumbs: "True", 
      },
    }
  ];
for (const { testId, params} of testData){
test(`${testId} get random images with thumbnails`, 
  {
    tag: ["@regression"], 
    annotation: {
      type: "description",
      description: "Returns the specified number of randomly selected APOD entries, including video thumbnails when applicable.",
    },
  },
  async ({ request }) => {
  const response = await request.get(`/planetary/apod`, {
    params: params,
  });
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  for (const item of body) {
    expect(item).toHaveProperty('date');
    expect(typeof item.date).toBe('string');
  } 
  
  const headers = await response.headers();
  expect(headers['content-type']).toBe('application/json');

});
}