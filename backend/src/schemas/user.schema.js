// OWNER: DEV 1 — Zod schemas барои users
import { z } from "zod"

export const updateProfileSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be at most 50 characters"),
    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be at most 50 characters"),
    headline: z.string().trim().max(100, "Headline must be at most 100 characters"),
    location: z.string().trim(),
    about: z.string().trim(),
    avatarUrl: z.string().trim(),
    coverUrl: z.string().trim(),
  })
  .partial()

export const experienceSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  company: z.string().trim().min(1, "Company is required"),
  location: z.string().trim(),
  startDate: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Start date is required"),
  endDate: z.string().regex(/^(\d{4}-(0[1-9]|1[0-2]))?$/, "Invalid end date"),
  description: z.string().trim(),
})

export const educationSchema = z.object({
  school: z.string().trim().min(1, "School is required"),
  degree: z.string().trim(),
  field: z.string().trim(),
  startYear: z.number({ error: "Start year is required" }).int().min(1900, "Invalid year").max(2100, "Invalid year"),
  endYear: z.number({ error: "End year is required" }).int().min(1900, "Invalid year").max(2100, "Invalid year"),
})

export const skillSchema = z.object({
  skill: z.string().trim().min(1, "Skill is required"),
})
