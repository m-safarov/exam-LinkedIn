// OWNER: DEV 1 — Сервис контактов и заявок в друзья (connections.json).
import { readData, writeData, nextId } from "../utils/db.js"
import createNotification from "../utils/createNotification.js"

// POST /api/connections/:userId
export async function sendRequest(senderId, receiverId) {
  if (senderId === receiverId) {
    const err = new Error("You cannot connect with yourself")
    err.status = 400
    throw err
  }

  const users = await readData("users")
  if (!users.find((u) => u.id === receiverId)) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }

  const connections = await readData("connections")
  const exists = connections.find(
    (c) =>
      (c.senderId === senderId && c.receiverId === receiverId) ||
      (c.senderId === receiverId && c.receiverId === senderId),
  )
  if (exists) {
    const err = new Error("Request already exists")
    err.status = 400
    throw err
  }

  const connection = {
    id: nextId(connections),
    senderId,
    receiverId,
    status: "pending",
    createdAt: new Date().toISOString(),
  }
  connections.push(connection)
  await writeData("connections", connections)
  await createNotification(receiverId, "request", senderId)
  return connection
}
