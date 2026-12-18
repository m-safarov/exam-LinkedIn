// OWNER: DEV 2 — Zod schemas for posts and comments.
import { z } from "zod"

export const postSchema = z.object({
  text: z.string({ error: "Post text is required" }).trim().min(1, "Post text is required"),
  imageUrl: z.string().trim().optional().default(""),
})

export const commentSchema = z.object({
  text: z.string({ error: "Comment text is required" }).trim().min(1, "Comment text is required"),
})
