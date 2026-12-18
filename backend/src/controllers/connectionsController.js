// OWNER: DEV 1 — Контроллер контактов и заявок (только req/res, вызовы connections.service.js).
import * as connectionsService from "../services/connections.service.js"

// POST /api/connections/:userId
export async function sendRequest(req, res) {
  res.status(201).json(await connectionsService.sendRequest(req.user.id, Number(req.params.userId)))
}
