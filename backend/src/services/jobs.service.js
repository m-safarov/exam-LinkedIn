// OWNER: DEV 1 — Сервис вакансий и откликов (jobs.json, applications.json, savedJobs.json).
import { readData, writeData, nextId } from "../utils/db.js"

// GET /api/jobs?q=&type=&location=
export async function getJobs(userId, q, type, location) {
  const text = q.trim().toLowerCase()
  const jobs = await readData("jobs")
  const savedJobs = await readData("savedJobs")
  return jobs
    .filter((j) => `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(text))
    .filter((j) => !type || j.type === type)
    .filter((j) => !location || j.location === location)
    .map((j) => ({ ...j, saved: savedJobs.find((el) => el.jobId === j.id && el.userId === userId) !== undefined }))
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
  const savedJobs = await readData("savedJobs")
  const savedJob = savedJobs.find((el) => el.jobId === id && el.userId === userId)
  return {
    ...job,
    applicationsCount: applications.length,
    applied: myApplication !== undefined,
    saved: savedJob !== undefined,
  }
}

// POST /api/jobs/:id/save — бори дуюм аз захира мебарорад
export async function toggleSave(userId, jobId) {
  const jobs = await readData("jobs")
  if (!jobs.find((j) => j.id === jobId)) {
    const err = new Error("Job not found")
    err.status = 404
    throw err
  }

  const savedJobs = await readData("savedJobs")
  const savedJob = savedJobs.find((el) => el.jobId === jobId && el.userId === userId)
  if (savedJob) {
    await writeData("savedJobs", savedJobs.filter((el) => el.id !== savedJob.id))
    return { saved: false }
  }

  savedJobs.push({ id: nextId(savedJobs), jobId, userId, createdAt: new Date().toISOString() })
  await writeData("savedJobs", savedJobs)
  return { saved: true }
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
