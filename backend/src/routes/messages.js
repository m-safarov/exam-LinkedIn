// DEV 2 — Messaging. Пайваст дар app.js: /api/conversations (на /api/messages!)
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import validate from "../middleware/validate.js"
import { messageSchema } from "../schemas/message.schema.js"
import * as messagesController from "../controllers/messagesController.js"

const router = express.Router()
router.use(authMiddleware)

router.get("/", messagesController.getConversations)
router.get("/:userId/messages", messagesController.getMessages)
router.post("/:userId/messages", validate(messageSchema), messagesController.sendMessage)

export default router
