import { test, expect } from '@playwright/test';
import { PostsClient } from '@clients/PostsClient';
import { postSchema, postArraySchema } from '@schemas/post.schema';
import { expectValidResponse } from '@utils/assertions';

/**
 * FUNDAMENTAL: schema validation.
 * Property-by-property assertions only check what you remembered to
 * check. Schema validation checks the *entire* shape at once and catches
 * contract drift — a renamed field, a type change, an unexpectedly
 * nullable value — that ad hoc assertions miss.
 */
test.describe('Fundamentals: schema validation', () => {
  let client: PostsClient;

  test.beforeEach(({ request }) => {
    client = new PostsClient(request);
  });

  test('a single post matches the expected schema', async () => {
    const res = await client.getById(1);
    const post = await expectValidResponse(res, postSchema);

    expect(post.id).toBe(1);
  });

  test('a list of posts matches the expected schema', async () => {
    const res = await client.getAll();
    const posts = await expectValidResponse(res, postArraySchema);

    expect(posts.length).toBeGreaterThan(0);
  });

  test('schema validation fails loudly when a field is the wrong type', async () => {
    // Demonstrates the failure mode itself: intentionally validate the
    // wrong shape against real data so the test suite documents what a
    // caught contract break actually looks like.
    const res = await client.getById(1);
    const body = await res.json();
    const corrupted = { ...body, id: String(body.id) }; // id should be number, not string

    const result = postSchema.safeParse(corrupted);
    expect(result.success).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: schema-validation fundamentals to add as the API
// surface grows:
//
// - One schema + one "matches schema" test per resource (users,
//   comments, albums)
// - Schema tests for error response envelopes, not just success cases
// - Snapshot the schema itself and diff it in CI to catch backend
//   changes before a human notices — many teams wire this into contract
//   testing tools (e.g. Pact) once the API has real consumers
// ─────────────────────────────────────────────────────────────
