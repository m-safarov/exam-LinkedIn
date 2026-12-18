// OWNER: DEV 1 — Server Actions пользователей, профиля и рекомендаций (/api/users).
// Функсияҳои тағйирдиҳанда дар вақти хато матни онро бармегардонанд
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { User } from "@/types"

// GET /api/users/:id
export async function getUserById(id: number) {
  try {
    return await api.get<User>(`/users/${id}`)
  } catch {
    return null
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

// GET /api/users/suggestions
export async function getSuggestions() {
  try {
    return await api.get<User[]>("/users/suggestions")
  } catch {
    return null
  }
}

// PUT /api/users/me
export async function updateProfile(formData: FormData) {
  try {
    await api.put("/users/me", {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      headline: formData.get("headline"),
      location: formData.get("location"),
      about: formData.get("about"),
      avatarUrl: formData.get("avatarUrl"),
      coverUrl: formData.get("coverUrl"),
    })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// POST /api/users/me/experience
export async function addExperience(formData: FormData) {
  try {
    await api.post("/users/me/experience", {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate"),
      description: formData.get("description"),
    })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

// PUT /api/users/me/experience/:expId
export async function updateExperience(id: number, formData: FormData) {
  try {
    await api.put(`/users/me/experience/${id}`, {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate"),
      description: formData.get("description"),
    })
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
export async function addEducation(formData: FormData) {
  try {
    await api.post("/users/me/education", {
      school: formData.get("school"),
      degree: formData.get("degree"),
      field: formData.get("field"),
      startYear: Number(formData.get("startYear")),
      endYear: Number(formData.get("endYear")),
    })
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
