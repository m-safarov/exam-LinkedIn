// OWNER: DEV 1 — Zod schemas барои jobs
import { z } from "zod"

export const applySchema = z.object({
  coverLetter: z.string().trim().min(1, "Cover letter is required"),
  cvUrl: z.string().trim(),
})
