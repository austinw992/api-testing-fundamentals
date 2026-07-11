import { APIResponse, expect } from '@playwright/test';
import { ZodSchema } from 'zod';

/**
 * Wraps a raw APIResponse + zod schema check into one assertion so specs
 * read as intent ("this response matches the contract") rather than
 * repeating status-code + parse + shape boilerplate everywhere.
 */
export async function expectValidResponse<T>(
  response: APIResponse,
  schema: ZodSchema<T>,
  expectedStatus = 200,
): Promise<T> {
  expect(response.status(), `Expected status ${expectedStatus}`).toBe(expectedStatus);

  const body = await response.json();
  const result = schema.safeParse(body);

  if (!result.success) {
    throw new Error(`Response failed schema validation:\n${JSON.stringify(result.error.format(), null, 2)}`);
  }

  return result.data;
}

/** Asserts a response's timing is under a given threshold — a basic perf-regression guardrail. */
export function expectFastResponse(startedAt: number, maxMs: number): void {
  const elapsed = Date.now() - startedAt;
  expect(elapsed, `Response took ${elapsed}ms, expected under ${maxMs}ms`).toBeLessThan(maxMs);
}

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: fundamentals worth adding as the suite grows
//
// - expectErrorShape(response, expectedCode) — for APIs with a
//   consistent error envelope, e.g. { error: { code, message } }
// - expectHeadersPresent(response, ['x-request-id', 'x-ratelimit-remaining'])
// - expectNoSensitiveDataLeaked(body, ['password', 'ssn', 'apiKey'])
//   to catch fields that should never appear in a response payload
// ─────────────────────────────────────────────────────────────
