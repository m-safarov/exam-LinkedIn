// OWNER: DEV 2 — Reusable post card component displaying author, content, actions, and comments.
"use client"

import Link from "next/link"
import { MessageSquareText, Pencil, ThumbsUp, Trash2 } from "lucide-react"
import { useState, type FormEvent } from "react"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/hooks/useAuth"
import { addComment, deletePost, getComments, toggleLike, updatePost } from "@/server/posts.server.actions"
import type { Comment, Post } from "@/types"

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const { user } = useAuth()
  const [modal, setModal] = useState<"edit" | "delete" | null>(null)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [comments, setComments] = useState<Comment[] | null>(null)
  const [commentError, setCommentError] = useState("")
  const isOwner = post.authorId === user?.id
  const date = new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

  const closeModal = () => {
    setError("")
    setModal(null)
  }

  const handleEdit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const message = await updatePost(post.id, new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)

    closeModal()
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await deletePost(post.id)
    setSaving(false)
    if (message) return setError(message)

    closeModal()
  }

  const loadComments = async (onlyIfOpen = false) => {
    setCommentError("")
    const data = await getComments(post.id)
    if (!data) return setCommentError("Could not load comments")

    setComments((current) => onlyIfOpen && !current ? current : data)
  }

  const handleComment = async () => {
    if (comments) {
      setComments(null)
      setCommentError("")
      return
    }
    await loadComments()
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <article className="flex min-w-0 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {post.author && (
              <Link href={`/profile/${post.authorId}`} className="flex items-center gap-3">
                <ProfileAvatar user={post.author} size="sm" />
                <div className="min-w-0">
                  <h3 className="text-base font-semibold wrap-break-word">{post.author.firstName} {post.author.lastName}</h3>
                  {post.author.headline && <p className="text-sm text-black/60 wrap-break-word">{post.author.headline}</p>}
                </div>
              </Link>
            )}
            <time dateTime={post.createdAt} className="text-xs text-black/60">{date}</time>
          </div>
          {isOwner && (
            <div className="flex gap-1">
              <Button type="button" variant="ghost" size="icon-lg" aria-label="Edit post" className="rounded-full text-black/60" onClick={() => setModal("edit")}>
                <Pencil className="size-[20px]" />
              </Button>
              <Button type="button" variant="ghost" size="icon-lg" aria-label="Delete post" className="rounded-full text-black/60" onClick={() => setModal("delete")}>
                <Trash2 className="size-[20px]" />
              </Button>
            </div>
          )}
        </div>
        <p className="whitespace-pre-wrap wrap-break-word text-sm text-black/90">{post.text}</p>
        {post.imageUrl && <img src={post.imageUrl} alt="Post image" className="w-full rounded-lg object-contain" />}
        <PostActions post={post} onComment={handleComment} />
        {commentError && <p role="alert" className="text-sm text-red-600">{commentError}</p>}
        {comments && <CommentList postId={post.id} comments={comments} onAdded={() => loadComments(true)} />}
      </article>
      <Modal open={modal === "edit"} onClose={() => !saving && closeModal()} title="Edit post">
        <form onSubmit={handleEdit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor={`edit-text-${post.id}`}>Post text</Label>
            <Textarea id={`edit-text-${post.id}`} name="text" defaultValue={post.text} required minLength={1} />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor={`edit-image-${post.id}`}>Image URL</Label>
            <Input id={`edit-image-${post.id}`} name="imageUrl" defaultValue={post.imageUrl} />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" className="rounded-full px-4" disabled={saving} onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]" disabled={saving}>
              Save
            </Button>
          </div>
        </form>
      </Modal>
      <Modal open={modal === "delete"} onClose={() => !saving && closeModal()} title="Delete post?">
        {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" className="rounded-full px-4" disabled={saving} onClick={closeModal}>
            Cancel
          </Button>
          <Button type="button" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]" disabled={saving} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </Card>
  )
}

interface PostActionsProps {
  post: Post
  onComment: () => Promise<void>
}

function PostActions({ post, onComment }: PostActionsProps) {
  const { user } = useAuth()
  const [liking, setLiking] = useState(false)
  const [commenting, setCommenting] = useState(false)
  const [error, setError] = useState("")
  const liked = user ? post.likes.includes(user.id) : false

  const handleLike = async () => {
    setError("")
    setLiking(true)
    const message = await toggleLike(post.id)
    setLiking(false)
    if (message) setError(message)
  }

  const handleComment = async () => {
    setCommenting(true)
    await onComment()
    setCommenting(false)
  }

  return (
    <div>
      <Separator />
      <div className="flex flex-wrap gap-2 pt-2">
        <Button type="button" variant="ghost" className={liked ? "text-[#0a66c2]!" : "text-black/60"} aria-pressed={liked} disabled={liking} onClick={handleLike}>
          <ThumbsUp className="size-[20px]" />
          Like {post.likes.length}
        </Button>
        <Button type="button" variant="ghost" className="text-black/60" disabled={commenting} onClick={handleComment}>
          <MessageSquareText className="size-[20px]" />
          Comment
        </Button>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

interface CommentListProps {
  postId: number
  comments: Comment[]
  onAdded: () => Promise<void>
}

function CommentList({ postId, comments, onAdded }: CommentListProps) {
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setError("")
    setSaving(true)
    const message = await addComment(postId, new FormData(form))
    if (message) {
      setSaving(false)
      return setError(message)
    }

    form.reset()
    await onAdded()
    setSaving(false)
  }

  return (
    <div className="flex flex-col gap-4">
      {comments.length > 0 && (
        <ul className="divide-y divide-gray-200">
          {comments.map((el) => (
            <li key={el.id} className="flex gap-3 py-4 last:pb-0">
              {el.author && <ProfileAvatar user={el.author} size="sm" />}
              <div className="min-w-0">
                {el.author && <p className="text-sm font-semibold wrap-break-word">{el.author.firstName} {el.author.lastName}</p>}
                <p className="whitespace-pre-wrap wrap-break-word text-sm text-black/90">{el.text}</p>
                <time dateTime={el.createdAt} className="text-xs text-black/60">
                  {new Date(el.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </time>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor={`comment-${postId}`}>Add a comment</Label>
          <Textarea id={`comment-${postId}`} name="text" required minLength={1} />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end">
          <Button type="submit" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]" disabled={saving}>
            Post comment
          </Button>
        </div>
      </form>
    </div>
  )
}
