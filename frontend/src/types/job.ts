// OWNER: DEV 1 — Job model matching backend/data/jobs.json.

export type JobType = "Full-time" | "Part-time" | "Remote" | "Internship" | "Contract"

export interface Job {
  id: number
  title: string
  company: string
  logoUrl?: string
  location: string
  type: JobType
  description: string
  requirements: string[]
  createdAt: string
  applicationsCount?: number
  applied?: boolean
  saved?: boolean
}
