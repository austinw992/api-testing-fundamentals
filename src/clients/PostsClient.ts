import { APIRequestContext } from '@playwright/test';
import { ApiClient } from './ApiClient';

export interface Post {
  id?: number;
  userId: number;
  title: string;
  body: string;
}

/**
 * Example resource client. This is the pattern to copy when you add a new
 * resource — thin, typed methods that delegate to the shared ApiClient so
 * auth/retry/logging stay centralized.
 */
export class PostsClient extends ApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  getAll() {
    return this.get('/posts');
  }

  getById(id: number) {
    return this.get(`/posts/${id}`);
  }

  getByUserId(userId: number) {
    return this.get('/posts', { params: { userId } });
  }

  create(post: Post) {
    return this.post('/posts', { data: post });
  }

  update(id: number, post: Partial<Post>) {
    return this.put(`/posts/${id}`, { data: post });
  }

  remove(id: number) {
    return this.delete(`/posts/${id}`);
  }
}

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: add sibling resource clients as the API surface
// grows, e.g.:
//
// export class UsersClient extends ApiClient { ... }
// export class CommentsClient extends ApiClient { ... }
// export class AlbumsClient extends ApiClient { ... }
// ─────────────────────────────────────────────────────────────
