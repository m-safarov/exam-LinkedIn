// OWNER: DEV 2 — Post composer trigger and modal for creating a new feed post.
"use client"

import { Plus } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState, type KeyboardEvent } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPost } from "@/server/posts.server.actions"
import type { PostPayload } from "@/types"

export default function CreatePost() {
  const t = useTranslations("Feed")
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
      <Button
        type="button"
        variant="outline"
        aria-label={t("startPost")}
        className="group fixed right-4 bottom-4 z-20 size-20 rounded-full border-gray-300 bg-white p-0 shadow-lg hover:bg-white lg:right-8 lg:bottom-8"
        onClick={() => setOpen(true)}
      >
        {/* 24 кадри Blender дар як сурат: ҳангоми hover кадр ба кадр мегузарад */}
        <span className="absolute bottom-2 left-1/2 size-[96px] -translate-x-1/2 overflow-hidden">
          <img src="/photos/studio-camera.webp" alt="" className="h-full w-[2304px] max-w-none ease-[steps(23)] group-hover:translate-x-[-2208px] group-focus-visible:translate-x-[-2208px] motion-safe:transition-transform motion-safe:duration-[900ms]" />
        </span>
        <span className="absolute -right-1 -bottom-1 flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#0a66c2] text-white group-hover:bg-[#004182]">
          <Plus className="size-[24px] motion-safe:transition-transform motion-safe:duration-[900ms] motion-safe:group-hover:rotate-180" />
        </span>
      </Button>
      <Modal open={open} onClose={() => !isSubmitting && closePost()} title={t("startPost")}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="post-text">{t("postText")}</Label>
            <Textarea className="min-h-28 max-h-[42dvh] border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="post-text" aria-invalid={errors.text !== undefined} {...register("text", { required: errorText("Post text is required") })} onKeyDown={handleKeyDown} />
            {errors.text && <p role="alert" className="text-sm text-red-600">{errors.text.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="post-image">{t("imageUrl")}</Label>
            <Input className="h-11 border-gray-300! bg-white text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="post-image" {...register("imageUrl")} />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button" variant="outline"
              className="h-10 rounded-full px-4"
              disabled={isSubmitting} onClick={closePost}
            >
              {common("cancel")}
            </Button>
            <Button
              type="submit"
              className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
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
