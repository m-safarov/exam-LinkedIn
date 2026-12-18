// OWNER: DEV 2 — Server Actions постов ленты, лайков и комментариев (/api/posts).
"use server"

import { refresh } from "next/cache"
import { api } from "@/lib/api"
import type { Comment, Post } from "@/types"

export async function getPosts() {
  try {
    return await api.get<Post[]>("/posts")
  } catch {
    return null
  }
}

export async function createPost(formData: FormData) {
  try {
    await api.post("/posts", {
      text: formData.get("text"),
      imageUrl: formData.get("imageUrl") ?? "",
    })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function updatePost(id: number, formData: FormData) {
  try {
    await api.put(`/posts/${id}`, {
      text: formData.get("text"),
      imageUrl: formData.get("imageUrl") ?? "",
    })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function deletePost(id: number) {
  try {
    await api.delete(`/posts/${id}`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function toggleLike(id: number) {
  try {
    await api.post(`/posts/${id}/like`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function toggleRepost(id: number) {
  try {
    await api.post(`/posts/${id}/repost`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function toggleBookmark(id: number) {
  try {
    await api.post(`/posts/${id}/bookmark`)
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}

export async function getComments(id: number) {
  try {
    return await api.get<Comment[]>(`/posts/${id}/comments`)
  } catch {
    return null
  }
}

export async function addComment(id: number, formData: FormData) {
  try {
    await api.post(`/posts/${id}/comments`, { text: formData.get("text") })
    refresh()
  } catch (error) {
    return (error as Error).message
  }
}
