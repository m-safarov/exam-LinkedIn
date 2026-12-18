// OWNER: DEV 1 — Контроллер контактов и заявок (только req/res, вызовы connections.service.js).
import * as connectionsService from "../services/connections.service.js"

// GET /api/connections
export async function getConnections(req, res) {
  res.json(await connectionsService.getConnections(req.user.id))
}

// GET /api/connections/requests
export async function getRequests(req, res) {
  res.json(await connectionsService.getRequests(req.user.id))
}

// POST /api/connections/:userId
export async function sendRequest(req, res) {
  res.status(201).json(await connectionsService.sendRequest(req.user.id, Number(req.params.userId)))
}

// PUT /api/connections/:id/accept
export async function acceptRequest(req, res) {
  res.json(await connectionsService.acceptRequest(req.user.id, Number(req.params.id)))
}

// PUT /api/connections/:id/decline
export async function declineRequest(req, res) {
  res.json(await connectionsService.declineRequest(req.user.id, Number(req.params.id)))
}

// DELETE /api/connections/:id
export async function removeConnection(req, res) {
  res.json(await connectionsService.removeConnection(req.user.id, Number(req.params.id)))
}
