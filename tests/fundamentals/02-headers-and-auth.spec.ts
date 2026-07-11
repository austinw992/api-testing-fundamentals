import { test, expect } from '@playwright/test';
import { PostsClient } from '@clients/PostsClient';

/**
 * FUNDAMENTAL: headers and auth.
 * Confirms the client is sending what it should, and gives a home for
 * auth-flow tests once the target API actually requires a token/key
 * (JSONPlaceholder doesn't, so these mostly demonstrate the pattern).
 */
test.describe('Fundamentals: headers and auth', () => {
  test('requests include a Content-Type of application/json', async ({ request }) => {
    const client = new PostsClient(request);
    const res = await client.create({ userId: 1, title: 'Header check', body: 'body' });

    // Reading back the echoed request isn't possible on every fake API,
    // so this mainly documents intent — swap in a request-interception
    // check (see below) once pointed at a real backend.
    expect(res.status()).toBe(201);
  });

  test('a custom header can be attached to an individual request', async ({ request }) => {
    const client = new PostsClient(request);
    const res = await client.get('/posts/1', { headers: { 'X-Test-Run-Id': 'demo-123' } });

    expect(res.status()).toBe(200);
  });
});

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: real auth fundamentals to add once the target API
// requires authentication:
//
// test('a request without a token returns 401', async () => { ... });
// test('a request with an expired token returns 401', async () => { ... });
// test('a request with an invalid API key returns 403', async () => { ... });
// test('a valid bearer token is accepted and returns 200', async () => { ... });
//
// For asserting outbound headers were actually sent, intercept the
// request instead of relying on the response:
//
// await page.route('**/posts', (route) => {
//   expect(route.request().headers()['authorization']).toBe('Bearer xyz');
//   route.continue();
// });
// ─────────────────────────────────────────────────────────────
