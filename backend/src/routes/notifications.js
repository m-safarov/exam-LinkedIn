// DEV 2 — Notifications. Пайваст дар app.js: /api/notifications
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import * as notificationsController from '../controllers/notificationsController.js';

const router = express.Router();
router.use(authMiddleware);

// TODO (Dev 2):
// router.get('/', notificationsController.getNotifications);    // { notifications, unreadCount }, навтарин аввал
// router.put('/read-all', notificationsController.markAllRead); // ҳамаи огоҳиҳои ман → read = true

export default router;
