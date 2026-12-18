// DEV 1 — Network. Пайваст дар app.js: /api/connections
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import * as connectionsController from "../controllers/connectionsController.js"

const router = express.Router()
router.use(authMiddleware)

router.post("/:userId", connectionsController.sendRequest)

export default router
