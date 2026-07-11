import { z } from 'zod';

/**
 * Schema-based response validation catches contract breaks (a field
 * renamed, a type changed from string to number, a field silently dropped)
 * that simple property-by-property assertions tend to miss.
 */
export const postSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().min(1),
  body: z.string(),
});

export const postArraySchema = z.array(postSchema);

export type PostSchemaType = z.infer<typeof postSchema>;

// ─────────────────────────────────────────────────────────────
// 🔧 EXPAND HERE: add one schema per resource as the API grows, e.g.:
//
// export const userSchema = z.object({
//   id: z.number(),
//   name: z.string(),
//   email: z.string().email(),
//   address: z.object({ city: z.string(), zipcode: z.string() }),
// });
//
// export const commentSchema = z.object({
//   id: z.number(),
//   postId: z.number(),
//   email: z.string().email(),
//   body: z.string(),
// });
// ─────────────────────────────────────────────────────────────
