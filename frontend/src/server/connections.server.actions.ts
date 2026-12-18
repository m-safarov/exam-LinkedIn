// OWNER: DEV 1 — Server Actions контактов и заявок в друзья (/api/connections).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { Connection } from "@/types"

// GET /api/connections
export async function getConnections() {
  try {
    return await api.get<Connection[]>("/connections")
  } catch {
    return null
  }
}

// GET /api/connections/requests
export async function getRequests() {
  try {
    return await api.get<Connection[]>("/connections/requests")
  } catch {
    return null
  }
}

// POST /api/connections/:userId
export async function sendRequest(userId: number) {
  try {
    await api.post(`/connections/${userId}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// PUT /api/connections/:id/accept
export async function acceptRequest(id: number) {
  try {
    await api.put(`/connections/${id}/accept`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// PUT /api/connections/:id/decline
export async function declineRequest(id: number) {
  try {
    await api.put(`/connections/${id}/decline`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// DELETE /api/connections/:id
export async function removeConnection(id: number) {
  try {
    await api.delete(`/connections/${id}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
