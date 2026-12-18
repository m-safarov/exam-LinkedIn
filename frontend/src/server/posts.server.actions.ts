// OWNER: DEV 2 — Server Actions постов ленты, лайков и комментариев (/api/posts).
'use server';

import { api } from '@/lib/api';
import type { Comment, Post, PostPayload, ToggleLikeResponse } from '@/types';

// GET /api/posts — получить список всех постов для ленты
export async function getPosts() {
  return await api.get<Post[]>('/posts');
}

// POST /api/posts — создать новый пост (text и необязательный imageUrl)
export async function createPost(data: PostPayload) {
  return await api.post<Post>('/posts', data);
}

// PUT /api/posts/:id — отредактировать свой пост
export async function updatePost(id: number, data: Partial<PostPayload>) {
  return await api.put<Post>(`/posts/${id}`, data);
}

// DELETE /api/posts/:id — удалить свой пост
export async function deletePost(id: number) {
  return await api.delete<{ message: string }>(`/posts/${id}`);
}

// POST /api/posts/:id/like — поставить или убрать лайк (toggle)
export async function toggleLike(id: number) {
  return await api.post<ToggleLikeResponse>(`/posts/${id}/like`);
}

// GET /api/posts/:id/comments — получить комментарии к посту
export async function getComments(id: number) {
  return await api.get<Comment[]>(`/posts/${id}/comments`);
}

// POST /api/posts/:id/comments — добавить новый комментарий к посту
export async function addComment(id: number, text: string) {
  return await api.post<Comment>(`/posts/${id}/comments`, { text });
}
