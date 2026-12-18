// OWNER: DEV 2 — Scrollable message thread with periodic polling for new messages.
"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, SendHorizontal } from "lucide-react"
import { useEffect, useState, type FormEvent, type KeyboardEvent } from "react"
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
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    const timer = setInterval(() => router.refresh(), 4000)
    return () => clearInterval(timer)
  }, [router])

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Button asChild variant="ghost" size="icon-lg" className="rounded-full text-black/60">
            <Link href="/messages" aria-label="Back to conversations">
              <ArrowLeft className="size-[20px]" />
            </Link>
          </Button>
          {peer ? (
            <Link href={`/profile/${peer.id}`} className="flex min-w-0 items-center gap-3">
              <ProfileAvatar user={peer} size="sm" />
              <h2 className="text-xl font-semibold text-black/90 wrap-break-word">{peer.firstName} {peer.lastName}</h2>
            </Link>
          ) : <h2 className="text-xl font-semibold text-black/90">Messaging</h2>}
        </div>
        {!messages && <p role="alert" className="p-4 text-sm text-red-600">Could not load messages</p>}
        {messages && messages.length === 0 && <p className="p-4 text-sm text-gray-500">Суҳбат нест</p>}
        {messages && messages.length > 0 && (
          <ul className="flex max-h-[50vh] min-w-0 flex-col gap-3 overflow-y-auto" aria-live="polite">
            {messages.map((el) => (
              <li
                key={el.id}
                className={el.senderId === user?.id
                  ? "max-w-[85%] self-end rounded-lg bg-blue-50 px-3 py-2 whitespace-pre-wrap wrap-anywhere text-sm text-black/90"
                  : "max-w-[85%] self-start rounded-lg bg-gray-100 px-3 py-2 whitespace-pre-wrap wrap-anywhere text-sm text-black/90"}
              >
                {el.text}
              </li>
            ))}
          </ul>
        )}
        <div hidden={!messages}>
          <MessageInput key={userId} userId={userId} />
        </div>
      </div>
    </Card>
  )
}

interface MessageInputProps {
  userId: number
}

function MessageInput({ userId }: MessageInputProps) {
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (saving) return

    const form = e.currentTarget
    const formData = new FormData(form)
    setError("")
    setSaving(true)
    const message = await sendMessage(userId, formData)
    setSaving(false)
    if (message) return setError(message)

    form.reset()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return

    e.preventDefault()
    if (!saving) e.currentTarget.form?.requestSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="message-text">Message</Label>
        <Textarea id="message-text" name="text" required minLength={1} disabled={saving} onKeyDown={handleKeyDown} />
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end">
        <Button type="submit" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]" disabled={saving}>
          <SendHorizontal className="size-[20px]" />
          Send
        </Button>
      </div>
    </form>
  )
}
