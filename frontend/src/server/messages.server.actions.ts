// OWNER: DEV 2 — Server Actions диалогов и личных сообщений (/api/conversations).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { Conversation, Message } from "@/types"

export async function getConversations() {
  try {
    return await api.get<Conversation[]>("/conversations")
  } catch {
    return null
  }
}

export async function getMessages(userId: number) {
  try {
    return await api.get<Message[]>(`/conversations/${userId}/messages`)
  } catch {
    return null
  }
}

export async function sendMessage(userId: number, text: string) {
  try {
    await api.post(`/conversations/${userId}/messages`, { text })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
