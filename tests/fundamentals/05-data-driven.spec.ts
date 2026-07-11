import { test, expect } from '@playwright/test';
import { PostsClient } from '@clients/PostsClient';
import { aPost } from '@data/builders';

/**
 * FUNDAMENTAL: data-driven testing.
 * Looping test cases over a table of inputs covers more ground with less
 * duplicated code, and each case still shows up as its own named result
 * in the report — a failure points straight at which input broke.
 */
test.describe('Fundamentals: data-driven testing', () => {
  const invalidTitles = [
    { label: 'empty string', value: '' },
    { label: 'only whitespace', value: '   ' },
    { label: 'very long (10k chars)', value: 'a'.repeat(10_000) },
    { label: 'contains emoji', value: '🚀 Launch Day 🚀' },
    { label: 'contains unicode', value: '日本語のタイトル' },
  ];

  for (const { label, value } of invalidTitles) {
    test(`create handles a title that is ${label}`, async ({ request }) => {
      const client = new PostsClient(request);
      const res = await client.create(aPost({ title: value }));

      // JSONPlaceholder accepts all of these; the point of this table is
      // the *pattern* — swap in real accept/reject expectations once
      // pointed at a backend with actual validation rules.
      expect(res.status()).toBe(201);
    });
  }

  const userIds = [1, 2, 3];
  for (const userId of userIds) {
    test(`filtering by userId=${userId} returns only that user's posts`, async ({ request }) => {
      const client = new PostsClient(request);
      const res = await client.getByUserId(userId);
      const posts = await res.json();

      for (const post of posts) {
        expect(post.userId).toBe(userId);
      }
    });
  }
});

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: data-driven fundamentals to add as the suite grows
//
// - Load test data from a fixture file (JSON/CSV) instead of inline
//   arrays once the table gets large:
//     import cases from '../fixtures/invalid-titles.json';
//
// - Parameterize across environments (dev/staging/prod base URLs) to
//   run the same suite against each without duplicating test files
//
// - Boundary-value tables for numeric fields once the API has them,
//   e.g. [0, 1, -1, MAX_INT, MAX_INT + 1]
// ─────────────────────────────────────────────────────────────
