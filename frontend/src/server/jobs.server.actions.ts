// OWNER: DEV 1 — Server Actions вакансий и откликов (/api/jobs).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { ApplyJobPayload, Job } from "@/types"

// GET /api/jobs?q=&type=&location=
export async function getJobs(q: string, type: string, location: string) {
  try {
    return await api.get<Job[]>(`/jobs?q=${encodeURIComponent(q)}&type=${encodeURIComponent(type)}&location=${encodeURIComponent(location)}`)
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

// POST /api/jobs/:id/save
export async function toggleSave(id: number) {
  try {
    await api.post(`/jobs/${id}/save`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/jobs/:id/apply
export async function applyToJob(id: number, data: ApplyJobPayload) {
  try {
    await api.post(`/jobs/${id}/apply`, data)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
