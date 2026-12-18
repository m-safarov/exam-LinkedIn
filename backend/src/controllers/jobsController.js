// OWNER: DEV 1 — Контроллер вакансий и откликов (только req/res, вызовы jobs.service.js).
import * as jobsService from "../services/jobs.service.js"

// GET /api/jobs?q=&type=&location=
export async function getJobs(req, res) {
  res.json(await jobsService.getJobs(req.user.id, req.query.q ?? "", req.query.type, req.query.location))
}

// GET /api/jobs/:id
export async function getJobById(req, res) {
  res.json(await jobsService.getJobById(req.user.id, Number(req.params.id)))
}

// POST /api/jobs/:id/save
export async function toggleSave(req, res) {
  res.json(await jobsService.toggleSave(req.user.id, Number(req.params.id)))
}

// POST /api/jobs/:id/apply
export async function applyToJob(req, res) {
  res.status(201).json(await jobsService.applyToJob(req.user.id, Number(req.params.id), req.body))
}
