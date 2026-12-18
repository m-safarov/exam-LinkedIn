// OWNER: DEV 1 — Server Actions контактов и заявок в друзья (/api/connections).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { Connection } from "@/types"

// POST /api/connections/:userId
export async function sendRequest(userId: number) {
  try {
    await api.post<Connection>(`/connections/${userId}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
