// OWNER: DEV 1 — Сервис контактов и заявок в друзья (connections.json).
import { readData, writeData, nextId } from "../utils/db.js"
import createNotification from "../utils/createNotification.js"
import { toPublicUser } from "./auth.service.js"

// GET /api/connections
export async function getConnections(userId) {
  const connections = await readData("connections")
  const users = await readData("users")
  const myConnections = connections.filter(
    (c) => c.status === "accepted" && (c.senderId === userId || c.receiverId === userId),
  )

  return myConnections.map((c) => {
    // Ман фиристода бошам ҳам, гирифта бошам ҳам, тарафи дигар лозим аст
    const user = users.find((u) => u.id !== userId && (u.id === c.senderId || u.id === c.receiverId))
    return { ...c, user: toPublicUser(user) }
  })
}

// GET /api/connections/requests
export async function getRequests(userId) {
  const connections = await readData("connections")
  const users = await readData("users")
  const myRequests = connections.filter((c) => c.status === "pending" && c.receiverId === userId)

  return myRequests.map((c) => {
    const user = users.find((u) => u.id === c.senderId)
    return { ...c, user: toPublicUser(user) }
  })
}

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

// PUT /api/connections/:id/accept
export async function acceptRequest(userId, id) {
  const connections = await readData("connections")
  const connection = connections.find((c) => c.id === id && c.status === "pending")
  if (!connection) {
    const err = new Error("Request not found")
    err.status = 404
    throw err
  }
  // Танҳо касе, ки дархостро гирифтааст, ҷавоб медиҳад
  if (connection.receiverId !== userId) {
    const err = new Error("This is not your request")
    err.status = 403
    throw err
  }

  connection.status = "accepted"
  await writeData("connections", connections)
  await createNotification(connection.senderId, "accepted", userId)
  return connection
}

// PUT /api/connections/:id/decline
export async function declineRequest(userId, id) {
  const connections = await readData("connections")
  const connection = connections.find((c) => c.id === id && c.status === "pending")
  if (!connection) {
    const err = new Error("Request not found")
    err.status = 404
    throw err
  }
  // Танҳо касе, ки дархостро гирифтааст, ҷавоб медиҳад
  if (connection.receiverId !== userId) {
    const err = new Error("This is not your request")
    err.status = 403
    throw err
  }

  connection.status = "declined"
  await writeData("connections", connections)
  return connection
}

// DELETE /api/connections/:id
export async function removeConnection(userId, id) {
  const connections = await readData("connections")
  const connection = connections.find((c) => c.id === id)
  if (!connection) {
    const err = new Error("Connection not found")
    err.status = 404
    throw err
  }
  if (connection.senderId !== userId && connection.receiverId !== userId) {
    const err = new Error("This is not your connection")
    err.status = 403
    throw err
  }

  const newConnections = connections.filter((c) => c.id !== id)
  await writeData("connections", newConnections)
  return connection
}
