// OWNER: DEV 2 — Reusable post card component displaying author, content, actions, and comments.
"use client"

import Link from "next/link"
import { Bookmark, MessageSquareText, Pencil, Repeat2, ThumbsUp, Trash2 } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState, type FormEvent, type KeyboardEvent } from "react"
import { toast } from "sonner"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/hooks/useAuth"
import { addComment, deletePost, getComments, toggleBookmark, toggleLike, toggleRepost, updatePost } from "@/server/posts.server.actions"
import type { Comment, Post } from "@/types"

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const t = useTranslations("Feed")
  const common = useTranslations("Common")
  const { user } = useAuth()
  const [modal, setModal] = useState<"edit" | "delete" | null>(null)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [comments, setComments] = useState<Comment[] | null>(null)
  const [commentError, setCommentError] = useState("")
  const isOwner = post.authorId === user?.id
  const date = new Date(post.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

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

    toast.success(common("saved"))
    closeModal()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!saving) e.currentTarget.form?.requestSubmit()
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await deletePost(post.id)
    setSaving(false)
    if (message) return setError(message)

    toast.success(common("deleted"))
    closeModal()
  }

  const handleComment = async () => {
    setCommentError("")
    if (comments) return setComments(null)

    const data = await getComments(post.id)
    if (!data) return setCommentError(t("commentsError"))
    setComments(data)
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 pb-2 md:px-6 md:pt-5">
      <article id={`post-${post.id}`} className="flex min-w-0 flex-col gap-3 [scroll-margin-top:120px]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 [&:has(a)_time]:ml-[60px]">
            {post.author && (
              <Link
                href={`/profile/${post.authorId}`}
                className="flex items-start gap-3 rounded-lg hover:text-[#0a66c2]!"
              >
                <ProfileAvatar user={post.author} size="sm" />
                <div className="min-w-0">
                  <h3 className="text-base font-semibold wrap-anywhere">{post.author.firstName} {post.author.lastName}</h3>
                  {post.author.headline && <p className="line-clamp-2 text-sm wrap-anywhere text-black/60">{post.author.headline}</p>}
                </div>
              </Link>
            )}
            <time dateTime={post.createdAt} className="block text-xs text-black/60">{date}</time>
          </div>
          {isOwner && (
            <div className="flex shrink-0">
              {!post.repost && (
                <Button
                  type="button" variant="ghost" size="icon-lg" aria-label={t("editPost")}
                  className="rounded-full text-black/60"
                  onClick={() => setModal("edit")}
                >
                  <Pencil className="size-[20px]" />
                </Button>
              )}
              <Button
                type="button" variant="ghost" size="icon-lg" aria-label={t("deletePost")}
                className="rounded-full text-black/60 hover:bg-red-50 hover:text-red-700"
                onClick={() => setModal("delete")}
              >
                <Trash2 className="size-[20px]" />
              </Button>
            </div>
          )}
        </div>
        {post.repost && (
          <>
            <p className="flex items-center gap-2 text-sm text-black/60"><Repeat2 className="size-4" /> {t("repostedPost")}</p>
            <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-gray-300 p-3">
              {post.repost.author && (
                <Link href={`/profile/${post.repost.authorId}`} className="flex items-center gap-3 hover:text-[#0a66c2]!">
                  <ProfileAvatar user={post.repost.author} size="sm" />
                  <h3 className="text-base font-semibold wrap-anywhere">{post.repost.author.firstName} {post.repost.author.lastName}</h3>
                </Link>
              )}
              <p className="text-sm leading-6 whitespace-pre-wrap wrap-anywhere text-black/90">{post.repost.text}</p>
              {post.repost.imageUrl && <img src={post.repost.imageUrl} alt={t("postImage")} className="max-h-[65dvh] w-full rounded-lg bg-gray-50 object-contain" />}
            </div>
          </>
        )}
        {post.text && <p className="text-sm leading-6 whitespace-pre-wrap wrap-anywhere text-black/90">{post.text}</p>}
        {post.imageUrl && <img src={post.imageUrl} alt={t("postImage")} className="max-h-[65dvh] w-full rounded-lg bg-gray-50 object-contain" />}
        <PostActions post={post} commentsOpen={comments !== null} onComment={handleComment} />
        {commentError && <p role="alert" className="text-sm text-red-600">{commentError}</p>}
        {comments && <CommentList postId={post.id} comments={comments} onAdded={() => setComments(null)} />}
      </article>
      <Modal open={modal === "edit"} onClose={() => !saving && closeModal()} title={t("editPost")}>
        <form onSubmit={handleEdit} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor={`edit-text-${post.id}`}>{t("postText")}</Label>
            <Textarea className="min-h-28 max-h-[42dvh] border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id={`edit-text-${post.id}`} name="text" defaultValue={post.text} required minLength={1} onKeyDown={handleKeyDown} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor={`edit-image-${post.id}`}>{t("imageUrl")}</Label>
            <Input className="h-11 border-gray-300! bg-white text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id={`edit-image-${post.id}`} name="imageUrl" defaultValue={post.imageUrl} />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button" variant="outline"
              className="h-10 rounded-full px-4"
              disabled={saving} onClick={closeModal}
            >
              {common("cancel")}
            </Button>
            <Button
              type="submit"
              className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
              disabled={saving}
            >
              {common("save")}
            </Button>
          </div>
        </form>
      </Modal>
      <Modal open={modal === "delete"} onClose={() => !saving && closeModal()} title={t("deleteTitle")}>
        {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button" variant="outline"
            className="h-10 rounded-full px-4"
            disabled={saving} onClick={closeModal}
          >
            {common("cancel")}
          </Button>
          <Button
            type="button"
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            disabled={saving} onClick={handleDelete}
          >
            {common("delete")}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}

interface PostActionsProps {
  post: Post
  commentsOpen: boolean
  onComment: () => Promise<void>
}

function PostActions({ post, commentsOpen, onComment }: PostActionsProps) {
  const t = useTranslations("Feed")
  const common = useTranslations("Common")
  const { user } = useAuth()
  const [liking, setLiking] = useState(false)
  const [commenting, setCommenting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const liked = user ? post.likes.includes(user.id) : false

  const handleLike = async () => {
    setError("")
    setLiking(true)
    const message = await toggleLike(post.id)
    setLiking(false)
    if (message) setError(message)
  }

  const handleRepost = async () => {
    setError("")
    setSaving(true)
    const message = await toggleRepost(post.id)
    setSaving(false)
    if (message) return setError(message)

    toast.success(post.reposted ? t("repostRemoved") : t("repostAdded"))
  }

  const handleBookmark = async () => {
    setError("")
    setSaving(true)
    const message = await toggleBookmark(post.id)
    setSaving(false)
    if (message) return setError(message)

    toast.success(post.bookmarked ? t("bookmarkRemoved") : t("bookmarkAdded"))
  }

  const handleComment = async () => {
    setCommenting(true)
    await onComment()
    setCommenting(false)
  }

  return (
    <div>
      <Separator />
      <div className="grid grid-cols-4 gap-1 pt-2 [&>button]:h-13 [&>button]:min-w-0 [&>button]:flex-col [&>button]:gap-1 [&>button]:rounded-lg [&>button]:px-0 [&>button]:text-xs! [&>button]:font-semibold! sm:gap-2 sm:[&>button]:h-10 sm:[&>button]:flex-row sm:[&>button]:gap-2 sm:[&>button]:rounded-full">
        <Button type="button" variant="ghost" className={liked ? "group bg-blue-50 text-[#0a66c2]! [&_svg]:fill-blue-200" : "group text-black/60"} aria-pressed={liked} disabled={liking} onClick={handleLike}>
          <ThumbsUp className="size-[20px] motion-safe:transition-transform motion-safe:group-hover:scale-110" />
          {t("like")} {post.likes.length}
        </Button>
        <Button type="button" variant="ghost" className="text-black/60 aria-expanded:bg-blue-50 aria-expanded:text-[#0a66c2]" aria-expanded={commentsOpen} disabled={commenting} onClick={handleComment}>
          <MessageSquareText className="size-[20px]" />
          {t("comment")} {post.commentsCount > 0 && post.commentsCount}
        </Button>
        <Button type="button" variant="ghost" className="text-black/60 aria-pressed:bg-blue-50 aria-pressed:text-[#0a66c2]" aria-pressed={post.reposted} disabled={saving} onClick={handleRepost}>
          <Repeat2 className="size-[20px]" />
          {t("repost")} {post.repostsCount > 0 && post.repostsCount}
        </Button>
        <Button type="button" variant="ghost" className="text-black/60 aria-pressed:bg-blue-50 aria-pressed:text-[#0a66c2] aria-pressed:[&_svg]:fill-current" aria-pressed={post.bookmarked} disabled={saving} onClick={handleBookmark}>
          <Bookmark className="size-[20px]" />
          {post.bookmarked ? common("saved") : common("save")}
        </Button>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

interface CommentListProps {
  postId: number
  comments: Comment[]
  onAdded: () => void
}

function CommentList({ postId, comments, onAdded }: CommentListProps) {
  const t = useTranslations("Feed")
  const common = useTranslations("Common")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setSaving(true)
    const message = await addComment(postId, new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)
    onAdded()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!saving) e.currentTarget.form?.requestSubmit()
  }

  return (
    <div className="flex flex-col gap-4 pb-2">
      {comments.length > 0 && (
        <ul className="flex flex-col gap-3">
          {comments.map((el) => (
            <li key={el.id} className="flex items-start gap-3 [&_[data-slot=avatar]]:size-9 [&_[data-slot=avatar-fallback]]:text-sm">
              {el.author && <ProfileAvatar user={el.author} size="sm" />}
              <div className="min-w-0 rounded-lg bg-slate-100 px-3 py-2">
                {el.author && <p className="text-sm font-semibold wrap-anywhere text-black/90">{el.author.firstName} {el.author.lastName}</p>}
                <p className="my-1 text-sm leading-5 whitespace-pre-wrap wrap-anywhere text-black/90">{el.text}</p>
                <time dateTime={el.createdAt} className="block text-xs text-black/60">
                  {new Date(el.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </time>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor={`comment-${postId}`}>{t("addComment")}</Label>
          <Textarea className="min-h-20 max-h-[42dvh] border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id={`comment-${postId}`} name="text" required minLength={1} onKeyDown={handleKeyDown} />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
            disabled={saving}
          >
            {t("postComment")}
          </Button>
        </div>
      </form>
    </div>
  )
}
