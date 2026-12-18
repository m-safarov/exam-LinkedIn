// OWNER: DEV 1 — Контроллер пользователей и профиля (только req/res, вызовы users.service.js).
import * as usersService from "../services/users.service.js"

// GET /api/users/search?q=
export async function searchUsers(req, res) {
  res.json(await usersService.searchUsers(req.user.id, req.query.q ?? ""))
}

// GET /api/users/suggestions
export async function getSuggestions(req, res) {
  res.json(await usersService.getSuggestions(req.user.id))
}

// GET /api/users/:id
export async function getUserById(req, res) {
  res.json(await usersService.getUserById(req.user.id, Number(req.params.id)))
}

// POST /api/users/:id/follow
export async function toggleFollow(req, res) {
  res.json(await usersService.toggleFollow(req.user.id, Number(req.params.id)))
}

// POST /api/users/:id/endorsements
export async function toggleEndorsement(req, res) {
  res.json(await usersService.toggleEndorsement(req.user.id, Number(req.params.id), req.body.skill))
}

// PUT /api/users/me
export async function updateProfile(req, res) {
  res.json(await usersService.updateProfile(req.user.id, req.body))
}

// POST /api/users/me/experience
export async function addExperience(req, res) {
  res.status(201).json(await usersService.addExperience(req.user.id, req.body))
}

// PUT /api/users/me/experience/:expId
export async function updateExperience(req, res) {
  res.json(await usersService.updateExperience(req.user.id, Number(req.params.expId), req.body))
}

// DELETE /api/users/me/experience/:expId
export async function deleteExperience(req, res) {
  res.json(await usersService.deleteExperience(req.user.id, Number(req.params.expId)))
}

// POST /api/users/me/education
export async function addEducation(req, res) {
  res.status(201).json(await usersService.addEducation(req.user.id, req.body))
}

// DELETE /api/users/me/education/:eduId
export async function deleteEducation(req, res) {
  res.json(await usersService.deleteEducation(req.user.id, Number(req.params.eduId)))
}

// POST /api/users/me/skills
export async function addSkill(req, res) {
  res.status(201).json(await usersService.addSkill(req.user.id, req.body.skill))
}

// DELETE /api/users/me/skills
export async function deleteSkill(req, res) {
  res.json(await usersService.deleteSkill(req.user.id, req.body.skill))
}
