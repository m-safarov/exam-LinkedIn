// DEV 2 — Feed. Пайваст дар app.js: /api/posts
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import * as postsController from '../controllers/postsController.js';

const router = express.Router();
router.use(authMiddleware);

// TODO (Dev 2):
// router.get('/', postsController.getPosts);                    // лента, навтарин аввал (+ author)
// router.post('/', postsController.createPost);                 // { text, imageUrl }
// router.put('/:id', postsController.updatePost);               // танҳо муаллиф, вагарна 403
// router.delete('/:id', postsController.deletePost);            // танҳо муаллиф (+ comment-ҳояш)
// router.post('/:id/like', postsController.toggleLike);         // toggle → { likesCount, likedByMe }
// router.get('/:id/comments', postsController.getComments);
// router.post('/:id/comments', postsController.addComment);     // → createNotification(authorId, 'comment', ман, postId)

export default router;
