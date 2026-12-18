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
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
      ring-0 p-4 sm:px-6 sm:pt-6 sm:pb-4">
      <article className="flex min-w-0 flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 [&:has(a)_time]:ml-14 sm:[&:has(a)_time]:ml-[60px]">
            {post.author && (
              <Link
                href={`/profile/${post.authorId}`}
                className="flex items-start gap-2 rounded-lg sm:gap-3 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                  hover:[&_h3]:text-[#0a66c2] motion-safe:[&_[data-slot=avatar]]:transition-transform
                  motion-safe:hover:[&_[data-slot=avatar]]:scale-[1.035] [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
                  [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]"
              >
                <ProfileAvatar user={post.author} size="sm" />
                <div className="min-w-0">
                  <h3 className="text-base font-semibold wrap-anywhere text-[#10243e]">{post.author.firstName} {post.author.lastName}</h3>
                  {post.author.headline && <p className="line-clamp-2 text-sm wrap-anywhere text-[#526174]">{post.author.headline}</p>}
                </div>
              </Link>
            )}
            <time dateTime={post.createdAt} className="mt-0.5 block text-xs text-[#526174]">{date}</time>
          </div>
          {isOwner && (
            <div className="flex shrink-0 gap-0 sm:gap-1">
              <Button
                type="button" variant="ghost" size="icon-lg" aria-label="Edit post"
                className="size-10 rounded-full border-slate-200 bg-white text-[#225789] shadow-xs hover:border-blue-200 hover:bg-blue-50
                  hover:text-[#064d99] focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600
                  focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
                  motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none
                  motion-reduce:active:translate-none!"
                onClick={() => setModal("edit")}
              >
                <Pencil className="size-[18px]" />
              </Button>
              <Button
                type="button" variant="ghost" size="icon-lg" aria-label="Delete post"
                className="size-10 rounded-xl text-slate-500 hover:bg-red-50 hover:text-[#b42318] hover:border-red-100 focus-visible:ring-red-300
                  duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                  motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                onClick={() => setModal("delete")}
              >
                <Trash2 className="size-[18px]" />
              </Button>
            </div>
          )}
        </div>
        <p className="text-[15px] leading-6 whitespace-pre-wrap wrap-anywhere text-slate-800">{post.text}</p>
        {post.imageUrl && <img src={post.imageUrl} alt="Post image" className="max-h-[65dvh] w-full rounded-xl border border-slate-100 bg-slate-50 object-contain" />}
        <PostActions post={post} onComment={handleComment} />
        {commentError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{commentError}</p>}
        {comments && <CommentList postId={post.id} comments={comments} onAdded={() => loadComments(true)} />}
      </article>
      <Modal open={modal === "edit"} onClose={() => !saving && closeModal()} title="Edit post">
        <form onSubmit={handleEdit} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1.5 text-slate-800 focus-within:text-[#0757a7] [&_label]:font-semibold">
            <Label htmlFor={`edit-text-${post.id}`}>Post text</Label>
            <Textarea className="min-h-28 max-h-[42dvh] min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900
              shadow-[inset_0_2px_3px_#132c4e0a] transition-[background-color,border-color,box-shadow] duration-[160ms]
              focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 motion-reduce:transition-none" id={`edit-text-${post.id}`} name="text" defaultValue={post.text} required minLength={1} />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 text-slate-800 focus-within:text-[#0757a7] [&_label]:font-semibold">
            <Label htmlFor={`edit-image-${post.id}`}>Image URL</Label>
            <Input className="h-11 min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900 shadow-[inset_0_2px_3px_#132c4e0a]
              transition-[background-color,border-color,box-shadow] duration-[160ms] focus-visible:border-[#0a66c2]! focus-visible:bg-white
              focus-visible:ring-blue-100 motion-reduce:transition-none" id={`edit-image-${post.id}`} name="imageUrl" defaultValue={post.imageUrl} />
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
          <div className="flex flex-wrap justify-end gap-3">
            <Button
              type="button" variant="outline"
              className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
                focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150
                ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
              disabled={saving} onClick={closeModal}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5 text-white font-semibold!
                shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
                active:shadow-[inset_0_2px_5px_#002f6659] disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100
                disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none focus-visible:border-blue-700 focus-visible:ring-2
                focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms]
                motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98]
                motion-reduce:transition-none motion-reduce:active:translate-none!"
              disabled={saving}
            >
              Save
            </Button>
          </div>
        </form>
      </Modal>
      <Modal open={modal === "delete"} onClose={() => !saving && closeModal()} title="Delete post?">
        {error && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button" variant="outline"
            className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
              focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150
              ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
              motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
            disabled={saving} onClick={closeModal}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="h-11 rounded-xl border-red-800 bg-linear-to-b from-[#c73731] to-[#ab211b] px-5 font-semibold! text-white
              shadow-[0_2px_0_#881a16] hover:brightness-[0.94] active:shadow-none focus-visible:ring-red-300 duration-150 ease-out
              active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98]
              motion-reduce:transition-none motion-reduce:active:translate-none!"
            disabled={saving} onClick={handleDelete}
          >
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
      <div className="flex flex-wrap gap-2 pt-2 [&>button]:h-11 [&>button]:rounded-xl [&>button]:px-3 [&>button]:font-semibold!
        [&>button]:duration-150
        [&>button]:focus-visible:ring-blue-600 [&>button]:hover:bg-blue-50 [&>button]:hover:text-[#0757a7]
        motion-safe:[&>button]:active:scale-[0.98] motion-reduce:[&>button]:active:translate-none!
        motion-reduce:[&>button]:transition-none">
        <Button type="button" variant="ghost" className={liked ? "group bg-[#e5f1ff] text-[#0757a7]! [&_svg]:fill-[#98caff]" : "group text-[#526174]"} aria-pressed={liked} disabled={liking} onClick={handleLike}>
          <ThumbsUp className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:rotate-[-12deg] motion-safe:group-hover:scale-[1.12]" />
          Like {post.likes.length}
        </Button>
        <Button type="button" variant="ghost" className="group text-[#526174]" disabled={commenting} onClick={handleComment}>
          <MessageSquareText className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:-translate-y-[2px]" />
          Comment
        </Button>
      </div>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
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
        <ul className="flex flex-col gap-3">
          {comments.map((el) => (
            <li key={el.id} className="flex items-start gap-2 sm:gap-3 [&_[data-slot=avatar]]:size-9 [&_[data-slot=avatar-fallback]]:text-base
              [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
              [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
              even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
              nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
              {el.author && <ProfileAvatar user={el.author} size="sm" />}
              <div className="min-w-0 rounded-2xl rounded-tl-[4px] bg-[#f0f5fa] px-4 py-3">
                {el.author && <p className="text-sm font-semibold wrap-anywhere text-[#10243e]">{el.author.firstName} {el.author.lastName}</p>}
                <p className="my-1 text-sm leading-6 whitespace-pre-wrap wrap-anywhere text-slate-800">{el.text}</p>
                <time dateTime={el.createdAt} className="mt-0.5 block text-xs text-[#526174]">
                  {new Date(el.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </time>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-1.5 text-slate-800 focus-within:text-[#0757a7] [&_label]:font-semibold">
          <Label htmlFor={`comment-${postId}`}>Add a comment</Label>
          <Textarea className="min-h-20 max-h-[30dvh] min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900
            shadow-[inset_0_2px_3px_#132c4e0a] transition-[background-color,border-color,box-shadow] duration-[160ms]
            focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 motion-reduce:transition-none" id={`comment-${postId}`} name="text" required minLength={1} />
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5 text-white font-semibold!
              shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
              active:shadow-[inset_0_2px_5px_#002f6659] disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100
              disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none focus-visible:border-blue-700 focus-visible:ring-2
              focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms]
              motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98]
              motion-reduce:transition-none motion-reduce:active:translate-none!"
            disabled={saving}
          >
            Post comment
          </Button>
        </div>
      </form>
    </div>
  )
}
