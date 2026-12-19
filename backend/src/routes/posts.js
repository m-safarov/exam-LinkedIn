// DEV 2 — Feed. Пайваст дар app.js: /api/posts
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import validate from "../middleware/validate.js"
import { commentSchema, postSchema } from "../schemas/post.schema.js"
import * as postsController from "../controllers/postsController.js"

const router = express.Router()
router.use(authMiddleware)

router.get("/", postsController.getPosts)
router.post("/", validate(postSchema), postsController.createPost)
router.put("/:id", validate(postSchema), postsController.updatePost)
router.delete("/:id", postsController.deletePost)
router.post("/:id/like", postsController.toggleLike)
router.post("/:id/repost", postsController.toggleRepost)
router.post("/:id/bookmark", postsController.toggleBookmark)
router.get("/:id/comments", postsController.getComments)
router.post("/:id/comments", validate(commentSchema), postsController.addComment)

export default router
