import { defineConfig } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
  ],
  use: {
    baseURL: env.baseUrl,
    extraHTTPHeaders: { Accept: 'application/json' },
  },

  // ─────────────────────────────────────────────────────────────
  // 🔧 EXPAND HERE: split into named projects once you have more than
  // one API surface to test, e.g.:
  //
  // projects: [
  //   { name: 'posts-api', testDir: './tests/fundamentals' },
  //   { name: 'users-api', testDir: './tests/users' },
  //   { name: 'contract',  testDir: './tests/contract' },
  // ],
  // ─────────────────────────────────────────────────────────────
});
