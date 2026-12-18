// OWNER: DEV 1 — Server Actions пользователей, профиля и рекомендаций (/api/users).
// Функсияҳои тағйирдиҳанда дар вақти хато матни онро бармегардонанд
"use server"

import { cookies } from "next/headers"
import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { EducationInput, ExperienceInput, UpdateProfilePayload, User } from "@/types"

// GET /api/users/:id
export async function getUserById(id: number) {
  try {
    return await api.get<User>(`/users/${id}`)
  } catch {
    return null
  }
}

// POST /api/users/:id/follow
export async function toggleFollow(id: number) {
  try {
    await api.post(`/users/${id}/follow`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/users/:id/endorsements
export async function toggleEndorsement(id: number, skill: string) {
  try {
    await api.post(`/users/${id}/endorsements`, { skill })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// GET /api/users/search?q=
export async function searchUsers(q: string) {
  try {
    return await api.get<User[]>(`/users/search?q=${encodeURIComponent(q)}`)
  } catch {
    return null
  }
}

// Ҷустуҷӯҳои охирин аз cookie: одамон ва вакансияҳо алоҳида
export async function getRecent(type: "people" | "jobs"): Promise<string[]> {
  const store = await cookies()
  const recent = store.get(`recent-${type}`)
  if (!recent) return []

  return JSON.parse(recent.value)
}

// Ҷустуҷӯи нав аввал меистад, танҳо 5-тои охирин мемонад
export async function saveRecent(type: "people" | "jobs", q: string) {
  const recent = await getRecent(type)
  const newRecent = [q, ...recent.filter((el) => el !== q)].slice(0, 5)

  const store = await cookies()
  store.set(`recent-${type}`, JSON.stringify(newRecent), { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 7 })
  return newRecent
}

// Як ҷустуҷӯро аз рӯйхат нест мекунад
export async function removeRecent(type: "people" | "jobs", q: string) {
  const recent = await getRecent(type)
  const newRecent = recent.filter((el) => el !== q)

  const store = await cookies()
  store.set(`recent-${type}`, JSON.stringify(newRecent), { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 7 })
  return newRecent
}

// GET /api/users/suggestions
export async function getSuggestions() {
  try {
    return await api.get<User[]>("/users/suggestions")
  } catch {
    return null
  }
}

// PUT /api/users/me
export async function updateProfile(data: UpdateProfilePayload) {
  try {
    await api.put("/users/me", data)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/users/me/experience
export async function addExperience(data: ExperienceInput) {
  try {
    await api.post("/users/me/experience", data)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// PUT /api/users/me/experience/:expId
export async function updateExperience(id: number, data: ExperienceInput) {
  try {
    await api.put(`/users/me/experience/${id}`, data)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// DELETE /api/users/me/experience/:expId
export async function deleteExperience(id: number) {
  try {
    await api.delete(`/users/me/experience/${id}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/users/me/education
export async function addEducation(data: EducationInput) {
  try {
    await api.post("/users/me/education", data)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// DELETE /api/users/me/education/:eduId
export async function deleteEducation(id: number) {
  try {
    await api.delete(`/users/me/education/${id}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/users/me/skills
export async function addSkill(skill: string) {
  try {
    await api.post("/users/me/skills", { skill })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// DELETE /api/users/me/skills
export async function deleteSkill(skill: string) {
  try {
    await api.delete("/users/me/skills", { skill })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
