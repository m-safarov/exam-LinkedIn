// OWNER: DEV 2 — Reusable post card component displaying author, content, actions, and comments.
// TODO:
//  - Dev 1 метавонад дар профил (Activity, bonus) import кунад. Props: <PostCard post={post} />
//  - муаллиф (ProfileAvatar, ном, headline → /profile/:authorId), text, imageUrl, вақт
//  - пости худ: Edit → postsService.updatePost(id, data), Delete → postsService.deletePost(id)
//  - PostActions + CommentList

import type { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return <div className="todo">PostCard — TODO (DEV 2): {post.text}</div>;
}
