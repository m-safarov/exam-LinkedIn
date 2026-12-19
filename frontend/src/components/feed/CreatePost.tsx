// OWNER: DEV 2 — Post composer trigger and modal for creating a new feed post.
"use client"

import { Plus } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState, type KeyboardEvent } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPost } from "@/server/posts.server.actions"
import type { PostPayload } from "@/types"

export default function CreatePost() {
  const t = useTranslations("Feed")
  const nav = useTranslations("Nav")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<PostPayload>()

  const closePost = () => {
    reset()
    setError("")
    setOpen(false)
  }

  const onSubmit = async (data: PostPayload) => {
    const message = await createPost(data)
    if (message) return setError(message)

    toast.success(t("posted"))
    closePost()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!isSubmitting) e.currentTarget.form?.requestSubmit()
  }

  return (
    <>
      <Card className="gap-0 rounded-3xl bg-linear-to-br from-[#302342] to-[#593e6e] p-5 ring-0 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 text-white md:gap-6">
          <h1 id="feed-title" className="font-serif text-4xl leading-none md:text-5xl">{nav("feed")}</h1>
          <Button type="button" className="h-[44px] gap-2 rounded-xl bg-[#ffd8b4] px-4 font-semibold! text-[#29223b] hover:bg-[#ffe5cf]" onClick={() => setOpen(true)}>
            <Plus aria-hidden="true" className="size-[20px]" />
            {t("startPost")}
          </Button>
        </div>
      </Card>
      <Modal open={open} onClose={() => !isSubmitting && closePost()} title={t("startPost")}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="post-text">{t("postText")}</Label>
            <Textarea className="min-h-28 max-h-[42dvh] border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]" id="post-text" aria-invalid={errors.text !== undefined} {...register("text", { required: errorText("Post text is required") })} onKeyDown={handleKeyDown} />
            {errors.text && <p role="alert" className="text-sm text-red-600">{errors.text.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="post-image">{t("imageUrl")}</Label>
            <Input className="h-11 border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]" id="post-image" {...register("imageUrl")} />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button" variant="outline"
              className="h-10 rounded-xl px-4"
              disabled={isSubmitting} onClick={closePost}
            >
              {common("cancel")}
            </Button>
            <Button
              type="submit"
              className="h-10 rounded-xl bg-[#573a78] px-4 font-semibold! text-white! hover:bg-[#442d60]"
              disabled={isSubmitting}
            >
              {t("post")}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
