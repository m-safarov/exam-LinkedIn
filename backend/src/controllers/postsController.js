// OWNER: DEV 2 — Контроллер постов, лайков и комментариев (только req/res, вызовы posts.service.js).
import * as postsService from "../services/posts.service.js"

export async function getPosts(req, res) {
  res.json(await postsService.getPosts(req.user.id))
}

export async function createPost(req, res) {
  res.status(201).json(await postsService.createPost(req.user.id, req.body))
}

export async function updatePost(req, res) {
  res.json(await postsService.updatePost(req.user.id, Number(req.params.id), req.body))
}

export async function deletePost(req, res) {
  res.json(await postsService.deletePost(req.user.id, Number(req.params.id)))
}

export async function toggleLike(req, res) {
  res.json(await postsService.toggleLike(req.user.id, Number(req.params.id)))
}

export async function toggleRepost(req, res) {
  res.json(await postsService.toggleRepost(req.user.id, Number(req.params.id)))
}

export async function toggleBookmark(req, res) {
  res.json(await postsService.toggleBookmark(req.user.id, Number(req.params.id)))
}

export async function getComments(req, res) {
  res.json(await postsService.getComments(Number(req.params.id)))
}

export async function addComment(req, res) {
  res.status(201).json(await postsService.addComment(req.user.id, Number(req.params.id), req.body.text))
}
