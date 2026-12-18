// OWNER: DEV 2 — Сервис уведомлений (notifications.json).
import { readData, writeData } from "../utils/db.js"

let pendingWrite = Promise.resolve()

export function writeNotifications(change) {
  // Навишти огоҳии Feed ва mark-all якдигарро дар JSON пахш намекунанд.
  const result = pendingWrite.then(change)
  pendingWrite = result.catch(() => {})
  return result
}

export async function getNotifications(userId) {
  const notifications = await readData("notifications")
  const users = await readData("users")
  const own = notifications.filter((el) => el.userId === userId)
  own.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt) || second.id - first.id)

  return {
    notifications: own.map((el) => {
      const fromUser = users.find((u) => u.id === el.fromUserId)
      if (!fromUser) return { ...el, fromUser: null }

      const { id, firstName, lastName, headline, avatarUrl } = fromUser
      return { ...el, fromUser: { id, firstName, lastName, headline, avatarUrl } }
    }),
    unreadCount: own.filter((el) => el.read === false).length,
  }
}

export async function markAllRead(userId) {
  return writeNotifications(async () => {
    const notifications = await readData("notifications")
    let changed = false

    for (const notification of notifications) {
      if (notification.userId === userId && notification.read !== true) {
        notification.read = true
        changed = true
      }
    }
    if (changed) await writeData("notifications", notifications)

    return { message: "All notifications marked as read" }
  })
}
