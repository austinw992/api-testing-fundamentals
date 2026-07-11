import { test, expect } from '@playwright/test';
import { PostsClient } from '@clients/PostsClient';

/**
 * FUNDAMENTAL: status code correctness.
 * The most basic contract an API has to hold — before checking anything
 * about response *content*, confirm it's responding with the *right kind*
 * of response for each situation.
 */
test.describe('Fundamentals: status codes', () => {
  let client: PostsClient;

  test.beforeEach(({ request }) => {
    client = new PostsClient(request);
  });

  test('GET on a collection returns 200', async () => {
    const res = await client.getAll();
    expect(res.status()).toBe(200);
  });

  test('GET on an existing resource returns 200', async () => {
    const res = await client.getById(1);
    expect(res.status()).toBe(200);
  });

  test('GET on a non-existent resource returns 404', async () => {
    const res = await client.getById(999_999);
    expect(res.status()).toBe(404);
  });

  test('POST that creates a resource returns 201', async () => {
    const res = await client.create({ userId: 1, title: 'New post', body: 'Body text' });
    expect(res.status()).toBe(201);
  });

  test('response Content-Type is application/json', async () => {
    const res = await client.getAll();
    expect(res.headers()['content-type']).toContain('application/json');
  });
});

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: additional status-code fundamentals to add once
// you're pointed at a real (non-demo) API:
//
// test('unauthenticated request returns 401', async () => { ... });
// test('authenticated but unauthorized request returns 403', async () => { ... });
// test('malformed JSON body returns 400, not 500', async () => { ... });
// test('unsupported HTTP method on a route returns 405', async () => { ... });
// test('exceeding rate limit returns 429 with Retry-After header', async () => { ... });
// ─────────────────────────────────────────────────────────────
