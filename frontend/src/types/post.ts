// OWNER: DEV 2 — Post model matching backend/data/posts.json.

import type { UserSummary } from "@/types/user"

export interface Post {
  id: number
  authorId: number
  text: string
  imageUrl: string
  likes: number[]
  commentsCount: number
  createdAt: string
  updatedAt: string
  author?: UserSummary | null
  repostId?: number
  repost: Post | null
  repostsCount: number
  reposted: boolean
  bookmarked: boolean
}

export interface PostPayload {
  text: string
  imageUrl?: string
}

export interface ToggleLikeResponse {
  likesCount: number
  likedByMe: boolean
}
