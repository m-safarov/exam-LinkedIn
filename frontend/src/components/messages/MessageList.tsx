// OWNER: DEV 2 — Scrollable message thread with periodic polling for new messages.
"use client"

import { useTranslations } from "next-intl"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, SendHorizontal } from "lucide-react"
import { useEffect, useState, type KeyboardEvent } from "react"
import { useForm } from "react-hook-form"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/hooks/useAuth"
import { sendMessage } from "@/server/messages.server.actions"
import type { Message, UserSummary } from "@/types"

interface MessageListProps {
  messages: Message[] | null
  peer?: UserSummary
  userId: number
}

export default function MessageList({ messages, peer, userId }: MessageListProps) {
  const t = useTranslations("Messages")
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    const timer = setInterval(() => router.refresh(), 4000)
    return () => clearInterval(timer)
  }, [router])

  return (
    <Card className="h-[clamp(360px,calc(100dvh_-_148px),780px)] min-w-0 gap-0 overflow-hidden rounded-2xl border border-[#e5dce8] p-0 ring-0 md:h-[clamp(420px,calc(100dvh_-_220px),680px)] dark:border-[#544760]">
      <div className="flex min-w-0 shrink-0 items-center gap-3 bg-[#f2edf8] p-4 sm:px-5 dark:bg-[#30263c]">
        <Button asChild variant="ghost" size="icon-lg" className="rounded-xl bg-white text-[#573a78]! hover:bg-[#e6d8f0] dark:text-[#e7d2f8]! dark:hover:bg-[#443255]">
          <Link href="/messages" aria-label={t("back")}>
            <ArrowLeft className="size-[20px]" />
          </Link>
        </Button>
        {peer ? (
          <Link href={`/profile/${peer.id}`} className="flex min-w-0 items-center gap-3 rounded-lg hover:underline">
            <ProfileAvatar user={peer} size="sm" />
            <h2 className="line-clamp-2 text-base font-semibold wrap-anywhere text-black/90">{peer.firstName} {peer.lastName}</h2>
          </Link>
        ) : <h2 className="text-base font-semibold text-black/90">{t("title")}</h2>}
      </div>
      {!messages && <p role="alert" className="p-4 text-sm text-red-600">{t("messagesError")}</p>}
      {messages && messages.length === 0 && (
        <p className="flex flex-1 items-center justify-center p-4 text-sm text-gray-500">{t("empty")}</p>
      )}
      {messages && messages.length > 0 && (
        <ul className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-[#fbf9fc] p-4 sm:p-6 dark:bg-[#252031]" aria-live="polite">
          {messages.map((el) => (
            <li
              key={el.id}
              className={el.senderId === user?.id
                ? "max-w-[88%] shrink-0 self-end rounded-2xl rounded-br-[4px] bg-[#573a78] px-4 py-2 text-sm leading-6 whitespace-pre-wrap wrap-anywhere text-white sm:max-w-[74%]"
                : "max-w-[88%] shrink-0 self-start rounded-2xl rounded-bl-[4px] border border-[#e5dce8] bg-white dark:border-[#544760] px-4 py-2 text-sm leading-6 whitespace-pre-wrap wrap-anywhere text-black/90 sm:max-w-[74%]"}
            >
              {el.text}
            </li>
          ))}
        </ul>
      )}
      <div hidden={!messages} className="shrink-0 border-t-[1px] border-[#e5dce8] p-3 sm:p-4 dark:border-[#544760]">
        <MessageInput key={userId} userId={userId} />
      </div>
    </Card>
  )
}

interface MessageForm {
  text: string
}

interface MessageInputProps {
  userId: number
}

function MessageInput({ userId }: MessageInputProps) {
  const t = useTranslations("Messages")
  const errorText = useTranslations("Errors")
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<MessageForm>()
  const [error, setError] = useState("")

  const onSubmit = async (data: MessageForm) => {
    setError("")
    const message = await sendMessage(userId, data.text)
    if (message) return setError(message)

    reset()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!isSubmitting) e.currentTarget.form?.requestSubmit()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 sm:gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <Label htmlFor="message-text">{t("message")}</Label>
        <Textarea
          className="min-h-10 max-h-[min(144px,18dvh)] resize-none rounded-xl! border-[#dfd5e7]! bg-[#fbf9fc] text-base! focus-visible:border-[#806396]! focus-visible:ring-purple-100 dark:border-[#544760]! dark:bg-[#252031]"
          id="message-text"
          readOnly={isSubmitting}
          aria-invalid={errors.text !== undefined}
          {...register("text", { required: errorText("Message text is required") })}
          onKeyDown={handleKeyDown}
        />
      </div>
      <Button type="submit" disabled={isSubmitting} className="h-10 rounded-xl bg-[#573a78] px-4 font-semibold! text-white hover:bg-[#442d60]">
        <SendHorizontal />
        {t("send")}
      </Button>
      {errors.text && <p role="alert" className="col-span-full text-sm text-red-600">{errors.text.message}</p>}
      {error && <p role="alert" className="col-span-full text-sm text-red-600">{error}</p>}
    </form>
  )
}
