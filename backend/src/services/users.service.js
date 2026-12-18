// OWNER: DEV 1 — Сервис пользователей и профиля (users.json, follows.json, endorsements.json).
import { readData, writeData, nextId } from "../utils/db.js"
import { toPublicUser } from "./auth.service.js"

// Дархост ё контакти байни ду одам, кӣ фиристод фарқ надорад
function findConnection(connections, userId, otherId) {
  return connections.find(
    (c) => (c.senderId === userId && c.receiverId === otherId) || (c.senderId === otherId && c.receiverId === userId),
  )
}

// GET /api/users/search?q=
export async function searchUsers(userId, q) {
  const text = q.trim().toLowerCase()
  if (!text) return []

  const users = await readData("users")
  const connections = await readData("connections")
  return users
    .filter((u) => `${u.firstName} ${u.lastName} ${u.headline}`.toLowerCase().includes(text))
    .map((u) => ({ ...toPublicUser(u), connection: findConnection(connections, userId, u.id) }))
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
export async function getUserById(userId, id) {
  const users = await readData("users")
  const user = users.find((u) => u.id === id)
  if (!user) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }

  const connections = await readData("connections")
  const myContacts = connections.filter((c) => c.status === "accepted" && (c.senderId === id || c.receiverId === id))
  const follows = await readData("follows")
  const followers = follows.filter((el) => el.userId === id)
  const endorsements = await readData("endorsements")
  return {
    ...toPublicUser(user),
    connection: findConnection(connections, userId, id),
    connectionsCount: myContacts.length,
    followersCount: followers.length,
    following: followers.find((el) => el.followerId === userId) !== undefined,
    endorsements: endorsements.filter((el) => el.userId === id),
  }
}

// POST /api/users/:id/follow — бори дуюм обунаро бекор мекунад
export async function toggleFollow(followerId, userId) {
  if (followerId === userId) {
    const err = new Error("You cannot follow yourself")
    err.status = 400
    throw err
  }

  const users = await readData("users")
  if (!users.find((u) => u.id === userId)) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }

  const follows = await readData("follows")
  const follow = follows.find((el) => el.followerId === followerId && el.userId === userId)
  if (follow) {
    await writeData("follows", follows.filter((el) => el.id !== follow.id))
    return { following: false }
  }

  follows.push({ id: nextId(follows), followerId, userId, createdAt: new Date().toISOString() })
  await writeData("follows", follows)
  return { following: true }
}

// POST /api/users/:id/endorsements — бори дуюм тасдиқро бекор мекунад
export async function toggleEndorsement(fromUserId, userId, skill) {
  if (fromUserId === userId) {
    const err = new Error("You cannot endorse yourself")
    err.status = 400
    throw err
  }

  const users = await readData("users")
  const user = users.find((u) => u.id === userId)
  if (!user) {
    const err = new Error("User not found")
    err.status = 404
    throw err
  }
  if (!user.skills.includes(skill)) {
    const err = new Error("Skill not found")
    err.status = 404
    throw err
  }

  const endorsements = await readData("endorsements")
  const endorsement = endorsements.find(
    (el) => el.userId === userId && el.fromUserId === fromUserId && el.skill === skill,
  )
  if (endorsement) {
    await writeData("endorsements", endorsements.filter((el) => el.id !== endorsement.id))
    return { endorsed: false }
  }

  endorsements.push({ id: nextId(endorsements), userId, skill, fromUserId, createdAt: new Date().toISOString() })
  await writeData("endorsements", endorsements)
  return { endorsed: true }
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
  // Малака нест шуд, тасдиқҳояш ҳам лозим нестанд
  const endorsements = await readData("endorsements")
  await writeData("endorsements", endorsements.filter((el) => el.userId !== userId || el.skill !== skill))
  return user.skills
}
