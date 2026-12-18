// OWNER: DEV 2 — Zod schema for sending a message.
import { z } from "zod"

export const messageSchema = z.object({
  text: z.string({ error: "Message text is required" }).trim().min(1, "Message text is required"),
})
