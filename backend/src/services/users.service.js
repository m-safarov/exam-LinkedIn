// OWNER: DEV 1 — Сервис пользователей и профиля (users.json).
import { readData, writeData, nextId } from "../utils/db.js"
import { toPublicUser } from "./auth.service.js"

// GET /api/users/search?q=
export async function searchUsers(q) {
  const text = q.trim().toLowerCase()
  if (!text) return []

  const users = await readData("users")
  return users
    .filter((u) => `${u.firstName} ${u.lastName} ${u.headline}`.toLowerCase().includes(text))
    .map(toPublicUser)
}

// GET /api/users/suggestions
export async function getSuggestions(userId) {
  const data = await readData("connections")
  const connections = data.filter((c) => c.senderId === userId || c.receiverId === userId)
  const users = await readData("users")
  return users
    .filter((u) => u.id !== userId)
    .filter((u) => !connections.find((c) => c.senderId === u.id || c.receiverId === u.id))
    .map(toPublicUser)
}

// GET /api/users/:id
export async function getUserById(id) {
  const users = await readData("users")
  const user = users.find((u) => u.id === id)
  if (!user) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }

  return toPublicUser(user)
}

// PUT /api/users/me
export async function updateProfile(userId, data) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)

  user.firstName = data.firstName ?? user.firstName
  user.lastName = data.lastName ?? user.lastName
  user.headline = data.headline ?? user.headline
  user.location = data.location ?? user.location
  user.about = data.about ?? user.about
  user.avatarUrl = data.avatarUrl ?? user.avatarUrl
  user.coverUrl = data.coverUrl ?? user.coverUrl
  await writeData("users", users)
  return toPublicUser(user)
}

// POST /api/users/me/experience
export async function addExperience(userId, data) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)

  user.experience.push({ id: nextId(user.experience), ...data })
  await writeData("users", users)
  return user.experience
}

// PUT /api/users/me/experience/:expId
export async function updateExperience(userId, expId, data) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  const item = user.experience.find((el) => el.id === expId)
  if (!item) {
    const err = new Error("Experience not found")
    err.status = 404
    throw err
  }

  item.title = data.title
  item.company = data.company
  item.location = data.location
  item.startDate = data.startDate
  item.endDate = data.endDate
  item.description = data.description
  await writeData("users", users)
  return user.experience
}

// DELETE /api/users/me/experience/:expId
export async function deleteExperience(userId, expId) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  if (!user.experience.find((el) => el.id === expId)) {
    const err = new Error("Experience not found")
    err.status = 404
    throw err
  }

  user.experience = user.experience.filter((el) => el.id !== expId)
  await writeData("users", users)
  return user.experience
}

// POST /api/users/me/education
export async function addEducation(userId, data) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)

  user.education.push({ id: nextId(user.education), ...data })
  await writeData("users", users)
  return user.education
}

// DELETE /api/users/me/education/:eduId
export async function deleteEducation(userId, eduId) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  if (!user.education.find((el) => el.id === eduId)) {
    const err = new Error("Education not found")
    err.status = 404
    throw err
  }

  user.education = user.education.filter((el) => el.id !== eduId)
  await writeData("users", users)
  return user.education
}

// POST /api/users/me/skills
export async function addSkill(userId, skill) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  if (user.skills.find((el) => el.toLowerCase() === skill.toLowerCase())) {
    const err = new Error("Skill already exists")
    err.status = 400
    throw err
  }

  user.skills.push(skill)
  await writeData("users", users)
  return user.skills
}

// DELETE /api/users/me/skills
export async function deleteSkill(userId, skill) {
  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  if (!user.skills.includes(skill)) {
    const err = new Error("Skill not found")
    err.status = 404
    throw err
  }

  user.skills = user.skills.filter((el) => el !== skill)
  await writeData("users", users)
  return user.skills
}
