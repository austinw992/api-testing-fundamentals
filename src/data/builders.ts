import { Post } from '@clients/PostsClient';

/**
 * Builder pattern for test data: sensible defaults, override only what a
 * given test cares about. Keeps specs readable — `aPost({ title: '' })`
 * says exactly what's being tested for, instead of a full literal object
 * repeated in every test.
 */
export function aPost(overrides: Partial<Post> = {}): Post {
  return {
    userId: 1,
    title: 'Default test post title',
    body: 'Default test post body',
    ...overrides,
  };
}

/** Generates N distinct posts, useful for bulk/pagination/concurrency tests. */
export function manyPosts(count: number, overrides: Partial<Post> = {}): Post[] {
  return Array.from({ length: count }, (_, i) =>
    aPost({ title: `Post ${i}`, body: `Body ${i}`, ...overrides }),
  );
}

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: add builders for each resource, and consider a
// faker-based version once tests need more realistic/randomized data:
//
// import { faker } from '@faker-js/faker';
//
// export function aUser(overrides: Partial<User> = {}): User {
//   return {
//     name: faker.person.fullName(),
//     email: faker.internet.email(),
//     ...overrides,
//   };
// }
// ─────────────────────────────────────────────────────────────
