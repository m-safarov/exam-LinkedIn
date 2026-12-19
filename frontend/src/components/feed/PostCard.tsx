// OWNER: DEV 2 — Reusable post card component displaying author, content, actions, and comments.
"use client"

import Link from "next/link"
import { Bookmark, MessageSquareText, Pencil, Repeat2, ThumbsUp, Trash2 } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState, type KeyboardEvent } from "react"
import { useForm } from "react-hook-form"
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
import type { Comment, Post, PostPayload } from "@/types"

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const t = useTranslations("Feed")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const { user } = useAuth()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<PostPayload>({
    defaultValues: { text: post.text, imageUrl: post.imageUrl },
  })
  const [modal, setModal] = useState<"edit" | "delete" | null>(null)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [comments, setComments] = useState<Comment[] | null>(null)
  const [commentError, setCommentError] = useState("")
  const isOwner = post.authorId === user?.id
  const date = new Date(post.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dushanbe" })

  const openEdit = () => {
    reset({ text: post.text, imageUrl: post.imageUrl })
    setModal("edit")
  }

  const closeModal = () => {
    setError("")
    setModal(null)
  }

  const onSubmit = async (data: PostPayload) => {
    const message = await updatePost(post.id, data)
    if (message) return setError(message)

    toast.success(common("saved"))
    closeModal()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!isSubmitting) e.currentTarget.form?.requestSubmit()
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await deletePost(post.id)
    setSaving(false)
    if (message) return setError(message)

    toast.success(common("deleted"))
    closeModal()
  }

  const loadComments = async (onlyWhileOpen = false) => {
    setCommentError("")
    const data = await getComments(post.id)
    if (!data) return setCommentError(t("commentsError"))
    setComments((current) => onlyWhileOpen && current === null ? null : data)
  }

  const handleComment = async () => {
    if (comments) {
      setCommentError("")
      return setComments(null)
    }
    await loadComments()
  }

  return (
    <Card className="gap-0 rounded-2xl border border-[#e5dce8] p-4 pb-2 ring-0 md:px-6 md:pt-5 dark:border-[#544760]">
      <article id={`post-${post.id}`} className="flex min-w-0 flex-col gap-4 [scroll-margin-top:120px]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 [&:has(a)_time]:ml-[60px]">
            {post.author && (
              <Link
                href={`/profile/${post.authorId}`}
                className="flex items-start gap-3 rounded-xl hover:text-[#573a78]! dark:hover:text-[#d9c0f5]!"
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
              <Button
                type="button" variant="ghost" size="icon-lg" aria-label={t("editPost")}
                className="rounded-xl text-[#655a72] hover:bg-[#f2edf8] hover:text-[#573a78] dark:text-[#c6b9cf] dark:hover:bg-[#372a45] dark:hover:text-[#e7d2f8]"
                onClick={openEdit}
              >
                <Pencil className="size-[20px]" />
              </Button>
              <Button
                type="button" variant="ghost" size="icon-lg" aria-label={t("deletePost")}
                className="rounded-xl text-[#655a72] hover:bg-[#f9e9ed] hover:text-[#9a334d] dark:text-[#c6b9cf] dark:hover:bg-[#522c3a] dark:hover:text-[#ffb7c7]"
                onClick={() => setModal("delete")}
              >
                <Trash2 className="size-[20px]" />
              </Button>
            </div>
          )}
        </div>
        <p className="text-base leading-relaxed whitespace-pre-wrap wrap-anywhere text-[#29223b] dark:text-[#eee4f7]">{post.text}</p>
        {post.imageUrl && <img src={post.imageUrl} alt={t("postImage")} className="max-h-[65dvh] w-full rounded-xl bg-[#f6f2f8] object-contain dark:bg-[#252031]" />}
        <PostActions post={post} commentsOpen={comments !== null} onComment={handleComment} />
        {commentError && <p role="alert" className="text-sm text-red-600">{commentError}</p>}
        {comments && <CommentList postId={post.id} comments={comments} onAdded={() => loadComments(true)} />}
      </article>
      <Modal open={modal === "edit"} onClose={() => !isSubmitting && closeModal()} title={t("editPost")}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor={`edit-text-${post.id}`}>{t("postText")}</Label>
            <Textarea className="min-h-28 max-h-[42dvh] border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]" id={`edit-text-${post.id}`} aria-invalid={errors.text !== undefined} {...register("text", { required: errorText("Post text is required") })} onKeyDown={handleKeyDown} />
            {errors.text && <p role="alert" className="text-sm text-red-600">{errors.text.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor={`edit-image-${post.id}`}>{t("imageUrl")}</Label>
            <Input className="h-11 border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]" id={`edit-image-${post.id}`} {...register("imageUrl")} />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button" variant="outline"
              className="h-10 rounded-xl px-4"
              disabled={isSubmitting} onClick={closeModal}
            >
              {common("cancel")}
            </Button>
            <Button
              type="submit"
              className="h-10 rounded-xl bg-[#573a78] px-4 font-semibold! text-white! hover:bg-[#442d60]"
              disabled={isSubmitting}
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
            className="h-10 rounded-xl px-4"
            disabled={saving} onClick={closeModal}
          >
            {common("cancel")}
          </Button>
          <Button
            type="button"
            className="h-10 rounded-xl bg-[#9a334d] px-4 font-semibold! text-white hover:bg-[#762439]"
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
      <Separator className="bg-[#ede5ef] dark:bg-[#544760]" />
      <div className="grid grid-cols-4 gap-1 pt-2 [&>button]:h-13 [&>button]:min-w-0 [&>button]:flex-col [&>button]:gap-1 [&>button]:rounded-lg [&>button]:px-0 [&>button]:text-xs! [&>button]:font-semibold! sm:gap-2 sm:[&>button]:h-10 sm:[&>button]:flex-row sm:[&>button]:gap-2 sm:[&>button]:rounded-xl">
        <Button type="button" variant="ghost" className={liked ? "group bg-[#eee5f6] text-[#573a78]! dark:bg-[#372a45] dark:text-[#e7d2f8]!" : "group text-[#655a72] hover:bg-[#f2edf8] hover:text-[#573a78] dark:text-[#c6b9cf] dark:hover:bg-[#372a45] dark:hover:text-[#e7d2f8]"} aria-pressed={liked} disabled={liking} onClick={handleLike}>
          <ThumbsUp className="size-[20px] motion-safe:transition-transform motion-safe:group-hover:scale-110" />
          {t("like")} {post.likes.length}
        </Button>
        <Button type="button" variant="ghost" className="text-[#655a72] hover:bg-[#f2edf8] aria-expanded:bg-[#eee5f6] aria-expanded:text-[#573a78] dark:text-[#c6b9cf] dark:hover:bg-[#372a45] dark:aria-expanded:bg-[#372a45] dark:aria-expanded:text-[#e7d2f8]" aria-expanded={commentsOpen} disabled={commenting} onClick={handleComment}>
          <MessageSquareText className="size-[20px]" />
          {t("comment")} {post.commentsCount > 0 && post.commentsCount}
        </Button>
        <Button type="button" variant="ghost" className="text-[#655a72] hover:bg-[#f2edf8] aria-pressed:bg-[#eee5f6] aria-pressed:text-[#573a78] dark:text-[#c6b9cf] dark:hover:bg-[#372a45] dark:aria-pressed:bg-[#372a45] dark:aria-pressed:text-[#e7d2f8]" aria-pressed={post.reposted} disabled={saving} onClick={handleRepost}>
          <Repeat2 className="size-[20px]" />
          {t("repost")} {post.repostsCount > 0 && post.repostsCount}
        </Button>
        <Button type="button" variant="ghost" className="text-[#655a72] hover:bg-[#f2edf8] aria-pressed:bg-[#eee5f6] aria-pressed:text-[#573a78] dark:text-[#c6b9cf] dark:hover:bg-[#372a45] dark:aria-pressed:bg-[#372a45] dark:aria-pressed:text-[#e7d2f8] aria-pressed:[&_svg]:fill-current" aria-pressed={post.bookmarked} disabled={saving} onClick={handleBookmark}>
          <Bookmark className="size-[20px]" />
          {post.bookmarked ? common("saved") : common("save")}
        </Button>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

interface CommentForm {
  text: string
}

interface CommentListProps {
  postId: number
  comments: Comment[]
  onAdded: () => Promise<void>
}

function CommentList({ postId, comments, onAdded }: CommentListProps) {
  const t = useTranslations("Feed")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CommentForm>()
  const [error, setError] = useState("")

  const onSubmit = async (data: CommentForm) => {
    setError("")
    const message = await addComment(postId, data.text)
    if (message) return setError(message)
    reset()
    await onAdded()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!isSubmitting) e.currentTarget.form?.requestSubmit()
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-[#f8f4f9] p-3 md:p-4 dark:bg-[#252031]">
      {comments.length > 0 && (
        <ul className="flex flex-col gap-3">
          {comments.map((el) => (
            <li key={el.id} className="flex items-start gap-3 [&_[data-slot=avatar]]:size-9 [&_[data-slot=avatar-fallback]]:text-sm">
              {el.author && <ProfileAvatar user={el.author} size="sm" />}
              <div className="min-w-0 rounded-xl bg-white px-3 py-2 dark:bg-[#30263c]">
                {el.author && <p className="text-sm font-semibold wrap-anywhere text-black/90">{el.author.firstName} {el.author.lastName}</p>}
                <p className="my-1 text-sm leading-5 whitespace-pre-wrap wrap-anywhere text-black/90">{el.text}</p>
                <time dateTime={el.createdAt} className="block text-xs text-black/60">
                  {new Date(el.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dushanbe" })}
                </time>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor={`comment-${postId}`}>{t("addComment")}</Label>
          <Textarea className="min-h-20 max-h-[42dvh] border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]" id={`comment-${postId}`} aria-invalid={errors.text !== undefined} {...register("text", { required: errorText("Comment text is required") })} onKeyDown={handleKeyDown} />
          {errors.text && <p role="alert" className="text-sm text-red-600">{errors.text.message}</p>}
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end">
          <Button
            type="submit"
            className="h-10 rounded-xl bg-[#573a78] px-4 font-semibold! text-white! hover:bg-[#442d60]"
            disabled={isSubmitting}
          >
            {t("postComment")}
          </Button>
        </div>
      </form>
    </div>
  )
}
