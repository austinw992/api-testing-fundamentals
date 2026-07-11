import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '@config/env';

export interface RequestOptions {
  headers?: Record<string, string>;
  data?: unknown;
  params?: Record<string, string | number>;
  /** Override the default retry count for this specific call. */
  retries?: number;
}

/**
 * A thin, reusable base client that every resource-specific client
 * (PostsClient, UsersClient, etc.) can extend or wrap. It centralizes the
 * things that shouldn't be repeated per-test: auth headers, retry-on-flake
 * logic, and request/response logging.
 */
export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly defaultRetries = 1,
  ) {}

  private buildHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json', ...extra };

    if (env.bearerToken) headers['Authorization'] = `Bearer ${env.bearerToken}`;
    if (env.apiKey) headers['X-API-Key'] = env.apiKey;

    return headers;
  }

  /** GET with retry-on-transient-failure built in. */
  async get(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.withRetry(
      () => this.request.get(path, { headers: this.buildHeaders(options.headers), params: options.params }),
      options.retries,
    );
  }

  async post(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.post(path, { headers: this.buildHeaders(options.headers), data: options.data });
  }

  async put(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.put(path, { headers: this.buildHeaders(options.headers), data: options.data });
  }

  async patch(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.patch(path, { headers: this.buildHeaders(options.headers), data: options.data });
  }

  async delete(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.delete(path, { headers: this.buildHeaders(options.headers) });
  }

  /**
   * Retries idempotent (read) calls on 5xx/network errors — never retries
   * writes automatically, since blind retries on POST can create
   * duplicate resources. Extend this if a specific write needs safe retry
   * (e.g. via an idempotency key header).
   */
  private async withRetry(fn: () => Promise<APIResponse>, retries = this.defaultRetries): Promise<APIResponse> {
    let lastResponse: APIResponse | undefined;

    for (let attempt = 0; attempt <= retries; attempt++) {
      lastResponse = await fn();
      if (lastResponse.status() < 500) return lastResponse;
    }

    return lastResponse as APIResponse;
  }

  // ─────────────────────────────────────────────────────────────
  // 🔧 EXPAND HERE: fundamentals worth adding as the project grows
  //
  // - Request/response logging toggle (e.g. via a DEBUG env var) for
  //   local debugging without polluting CI output
  // - Automatic OAuth2 token refresh when a call returns 401
  // - Rate-limit backoff (respect a `Retry-After` header instead of a
  //   fixed retry count)
  // - A `withCorrelationId()` helper that stamps each request with a
  //   unique id for tracing across microservices
  // ─────────────────────────────────────────────────────────────
}
