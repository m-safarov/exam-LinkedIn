// DEV 2 — Messaging. Пайваст дар app.js: /api/conversations (на /api/messages!)
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import * as messagesController from '../controllers/messagesController.js';

const router = express.Router();
router.use(authMiddleware);

// TODO (Dev 2):
// router.get('/', messagesController.getConversations);              // суҳбатҳо бо паёми охирин ва unread
// router.get('/:userId/messages', messagesController.getMessages);   // паёмҳо бо як нафар (→ read = true)
// router.post('/:userId/messages', messagesController.sendMessage);  // { text }; танҳо ба контакти accepted, вагарна 403

export default router;
