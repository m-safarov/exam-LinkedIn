// OWNER: DEV 2 — Контроллер уведомлений (только req/res, вызовы notifications.service.js).
import * as notificationsService from "../services/notifications.service.js"

export async function getNotifications(req, res) {
  res.json(await notificationsService.getNotifications(req.user.id))
}

export async function markAllRead(req, res) {
  res.json(await notificationsService.markAllRead(req.user.id))
}
