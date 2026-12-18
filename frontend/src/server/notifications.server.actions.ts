// OWNER: DEV 2 — Server Actions уведомлений (/api/notifications).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { NotificationsResponse } from "@/types"

export async function getNotifications() {
  try {
    return await api.get<NotificationsResponse>("/notifications")
  } catch {
    return null
  }
}

export async function markAllRead() {
  try {
    await api.put("/notifications/read-all")
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
