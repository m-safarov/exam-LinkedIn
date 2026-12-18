// OWNER: DEV 2 — Сервис диалогов и личных сообщений (messages.json).
import { nextId, readData, writeData } from "../utils/db.js"

let pendingWrite = Promise.resolve()

function writeMessages(change) {
  // Хондани чат ва фиристодани паём якдигарро дар JSON пахш намекунанд.
  const result = pendingWrite.then(change)
  pendingWrite = result.catch(() => {})
  return result
}

async function checkRecipient(otherId) {
  const users = await readData("users")
  if (!users.find((u) => u.id === otherId)) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }
}

export async function getConversations(userId) {
  const messages = await readData("messages")
  const users = await readData("users")
  const ownMessages = messages.filter((el) => el.senderId === userId || el.receiverId === userId)
  ownMessages.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt) || second.id - first.id)
  const conversations = []

  for (const message of ownMessages) {
    const otherId = message.senderId === userId ? message.receiverId : message.senderId
    const unread = message.receiverId === userId && message.read === false
    const conversation = conversations.find((el) => el.user.id === otherId)
    if (conversation) {
      if (unread) conversation.unreadCount += 1
      continue
    }

    const other = users.find((u) => u.id === otherId)
    if (!other) continue
    const { id, firstName, lastName, headline, avatarUrl } = other
    conversations.push({
      user: { id, firstName, lastName, headline, avatarUrl },
      lastMessage: message,
      unreadCount: unread ? 1 : 0,
    })
  }

  return conversations
}

export async function getMessages(userId, otherId) {
  return writeMessages(async () => {
    await checkRecipient(otherId)
    const messages = await readData("messages")
    const thread = messages.filter((el) => (
      (el.senderId === userId && el.receiverId === otherId) ||
      (el.senderId === otherId && el.receiverId === userId)
    ))

    let changed = false
    for (const message of thread) {
      if (message.receiverId === userId && message.read === false) {
        message.read = true
        changed = true
      }
    }
    if (changed) await writeData("messages", messages)

    return thread.sort((first, second) => Date.parse(first.createdAt) - Date.parse(second.createdAt) || first.id - second.id)
  })
}

export async function sendMessage(userId, otherId, text) {
  return writeMessages(async () => {
    await checkRecipient(otherId)
    const connections = await readData("connections")
    const connection = connections.find((el) => el.status === "accepted" && (
      (el.senderId === userId && el.receiverId === otherId) ||
      (el.senderId === otherId && el.receiverId === userId)
    ))
    if (!connection) {
      const err = new Error("You can message only your connections")
      err.status = 403
      throw err
    }

    const messages = await readData("messages")
    const message = {
      id: nextId(messages),
      senderId: userId,
      receiverId: otherId,
      text,
      read: false,
      createdAt: new Date().toISOString(),
    }
    messages.push(message)
    await writeData("messages", messages)
    return message
  })
}
