// DEV 1 — Network. Пайваст дар app.js: /api/connections
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import * as connectionsController from "../controllers/connectionsController.js"

const router = express.Router()
router.use(authMiddleware)

router.get("/", connectionsController.getConnections)
router.get("/requests", connectionsController.getRequests)
router.post("/:userId", connectionsController.sendRequest)
router.put("/:id/accept", connectionsController.acceptRequest)
router.put("/:id/decline", connectionsController.declineRequest)
router.delete("/:id", connectionsController.removeConnection)

export default router
