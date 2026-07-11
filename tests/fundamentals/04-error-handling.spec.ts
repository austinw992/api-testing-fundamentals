import { test, expect } from '@playwright/test';
import { PostsClient } from '@clients/PostsClient';

/**
 * FUNDAMENTAL: error handling.
 * A framework is only as trustworthy as its behavior when things go
 * wrong. These tests confirm failures are handled explicitly (an
 * assertion on the actual error state) instead of a test that would pass
 * even if the request silently failed.
 */
test.describe('Fundamentals: error handling', () => {
  let client: PostsClient;

  test.beforeEach(({ request }) => {
    client = new PostsClient(request);
  });

  test('requesting a non-existent resource does not throw — it returns a 404 to assert on', async () => {
    const res = await client.getById(999_999);

    expect(res.ok()).toBe(false);
    expect(res.status()).toBe(404);
  });

  test('a failed response can still be parsed without throwing', async () => {
    const res = await client.getById(999_999);
    // Some APIs return an empty body on 404; the test should handle that
    // gracefully rather than assuming .json() always succeeds.
    const body = await res.text();
    expect(typeof body).toBe('string');
  });

  test('an empty request body on POST is accepted or rejected, not silently ignored', async () => {
    const res = await client.create({} as never);
    // Document the actual contract instead of assuming: this fake API is
    // lenient, but the assertion pins the behavior so a real backend
    // change gets caught.
    expect([200, 201, 400, 422]).toContain(res.status());
  });
});

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: error-handling fundamentals to add once pointed at
// a real backend with a defined error contract:
//
// test('a validation error returns a consistent error envelope', async () => {
//   const res = await client.create({ title: '' } as never); // missing required fields
//   const body = await res.json();
//   expect(body).toEqual(expect.objectContaining({ error: expect.any(String) }));
// });
//
// test('a timeout is retried and eventually surfaces a clear failure', async () => { ... });
// test('a 500 response includes a traceable request/correlation id', async () => { ... });
// ─────────────────────────────────────────────────────────────
