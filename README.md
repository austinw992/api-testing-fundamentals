# API Testing Fundamentals

A deliberately small, well-organized base for API test automation — built to be **read and expanded**, not just run. Every file that represents a growth point ends with a clearly marked comment block showing where and how to add to it.

## Why this exists

Most starter API test repos are either a single flat file of requests, or a fully-built framework that's hard to see the bones of. This is the middle ground: each fundamental — config, auth, retries, schema validation, error handling, data-driven testing — gets its own small, real file, so you can point to any one of them and say "this is where X lives" and "here's exactly where I'd add Y."

## Fundamentals covered

| Fundamental | Where | What it demonstrates |
|---|---|---|
| Centralized config | `src/config/env.ts` | Tests never read `process.env` directly |
| Auth + retry + logging | `src/clients/ApiClient.ts` | Shared base client every resource client extends |
| Resource client pattern | `src/clients/PostsClient.ts` | Thin, typed methods per resource |
| Schema validation | `src/schemas/post.schema.ts` + `src/utils/assertions.ts` | Catching contract drift, not just status codes |
| Test data builders | `src/data/builders.ts` | Readable, override-only-what-matters test data |
| Status codes | `tests/fundamentals/01-status-codes.spec.ts` | The baseline contract every endpoint should hold |
| Headers & auth | `tests/fundamentals/02-headers-and-auth.spec.ts` | Where token/key-based auth tests will live |
| Schema validation in practice | `tests/fundamentals/03-schema-validation.spec.ts` | Full-shape checks, including a test of the failure mode itself |
| Error handling | `tests/fundamentals/04-error-handling.spec.ts` | Explicit assertions on failure states, not just happy paths |
| Data-driven testing | `tests/fundamentals/05-data-driven.spec.ts` | Table-driven cases that still report individually |

## How to expand it

Search the repo for `🔧 EXPAND HERE` — every placeholder is marked the same way, with a short comment explaining what belongs there and often a code sketch to start from:

```bash
grep -rn "EXPAND HERE" .
```

Typical next additions, roughly in the order most projects need them:
1. A second resource client (`UsersClient`, `CommentsClient`) following the `PostsClient` pattern
2. Real auth tests once the target API requires a token (401/403 cases)
3. OAuth2 token refresh handling in `ApiClient`
4. A second Playwright *project* in `playwright.config.ts` once you're testing more than one API surface
5. Contract testing (e.g. Pact) once this API has real downstream consumers

## Running it

```bash
npm install
cp .env.example .env      # fill in real values if pointing at a non-demo API
npm test
npm run report             # view the last HTML report
```

## License

MIT
