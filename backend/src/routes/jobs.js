// DEV 1 — Jobs. Пайваст дар app.js: /api/jobs
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import validate from "../middleware/validate.js"
import { applySchema } from "../schemas/job.schema.js"
import * as jobsController from "../controllers/jobsController.js"

const router = express.Router()
router.use(authMiddleware)

router.get("/", jobsController.getJobs)
router.get("/:id", jobsController.getJobById)
router.post("/:id/save", jobsController.toggleSave)
router.post("/:id/apply", validate(applySchema), jobsController.applyToJob)

export default router
