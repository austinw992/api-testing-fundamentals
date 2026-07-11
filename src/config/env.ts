import 'dotenv/config';

/**
 * Single source of truth for environment-dependent config.
 * Tests should never read process.env directly — they import `env` from
 * here, so switching environments (dev/staging/prod) never means touching
 * test files.
 */
export const env = {
  baseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  environment: process.env.API_ENV ?? 'dev',
  apiKey: process.env.API_KEY ?? '',
  bearerToken: process.env.BEARER_TOKEN ?? '',
} as const;

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: as you add environments, this is a good place
// for a lookup table instead of a single flat object, e.g.:
//
// const environments = {
//   dev:     { baseUrl: 'https://dev.api.example.com' },
//   staging: { baseUrl: 'https://staging.api.example.com' },
//   prod:    { baseUrl: 'https://api.example.com' },
// } as const;
//
// export const env = environments[process.env.API_ENV ?? 'dev'];
// ─────────────────────────────────────────────────────────────
