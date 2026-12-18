// OWNER: DEV 2 — Контроллер диалогов и сообщений (только req/res, вызовы messages.service.js).
import * as messagesService from "../services/messages.service.js"

export async function getConversations(req, res) {
  res.json(await messagesService.getConversations(req.user.id))
}

export async function getMessages(req, res) {
  res.json(await messagesService.getMessages(req.user.id, Number(req.params.userId)))
}

export async function sendMessage(req, res) {
  res.status(201).json(await messagesService.sendMessage(req.user.id, Number(req.params.userId), req.body.text))
}
