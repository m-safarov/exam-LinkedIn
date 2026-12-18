// DEV 2 — Notifications. Пайваст дар app.js: /api/notifications
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import * as notificationsController from "../controllers/notificationsController.js"

const router = express.Router()
router.use(authMiddleware)

router.get("/", notificationsController.getNotifications)
router.put("/read-all", notificationsController.markAllRead)

export default router
