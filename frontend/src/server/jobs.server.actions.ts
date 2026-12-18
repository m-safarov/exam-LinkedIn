// OWNER: DEV 1 — Server Actions вакансий и откликов (/api/jobs).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { Job } from "@/types"

// GET /api/jobs?q=
export async function getJobs(q: string) {
  try {
    return await api.get<Job[]>(`/jobs?q=${encodeURIComponent(q)}`)
  } catch {
    return null
  }
}

// GET /api/jobs/:id
export async function getJobById(id: number) {
  try {
    return await api.get<Job>(`/jobs/${id}`)
  } catch {
    return null
  }
}

// POST /api/jobs/:id/apply
export async function applyToJob(id: number, formData: FormData) {
  try {
    await api.post(`/jobs/${id}/apply`, {
      coverLetter: formData.get("coverLetter"),
      cvUrl: formData.get("cvUrl"),
    })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
