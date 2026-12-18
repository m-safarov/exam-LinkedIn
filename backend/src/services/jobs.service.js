// OWNER: DEV 1 — Сервис вакансий и откликов (jobs.json, applications.json).
import { readData, writeData, nextId } from "../utils/db.js"

// GET /api/jobs?q=&type=
export async function getJobs(q, type) {
  const text = q.trim().toLowerCase()
  const jobs = await readData("jobs")
  return jobs
    .filter((j) => `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(text))
    .filter((j) => !type || j.type === type)
}

// GET /api/jobs/:id
export async function getJobById(userId, id) {
  const jobs = await readData("jobs")
  const job = jobs.find((j) => j.id === id)
  if (!job) {
    const err = new Error("Job not found")
    err.status = 404
    throw err
  }

  const data = await readData("applications")
  const applications = data.filter((a) => a.jobId === id)
  const myApplication = applications.find((a) => a.userId === userId)
  return { ...job, applicationsCount: applications.length, applied: myApplication !== undefined }
}

// POST /api/jobs/:id/apply
export async function applyToJob(userId, jobId, data) {
  const jobs = await readData("jobs")
  if (!jobs.find((j) => j.id === jobId)) {
    const err = new Error("Job not found")
    err.status = 404
    throw err
  }

  const applications = await readData("applications")
  if (applications.find((a) => a.jobId === jobId && a.userId === userId)) {
    const err = new Error("You have already applied")
    err.status = 400
    throw err
  }

  const application = {
    id: nextId(applications),
    jobId,
    userId,
    coverLetter: data.coverLetter,
    cvUrl: data.cvUrl,
    createdAt: new Date().toISOString(),
  }
  applications.push(application)
  await writeData("applications", applications)
  return application
}
