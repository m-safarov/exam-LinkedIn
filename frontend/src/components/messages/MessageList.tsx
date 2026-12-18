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
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
      ring-0 min-w-0 py-0 h-[clamp(390px,calc(100dvh_-_150px),780px)] max-[350px]:h-[clamp(380px,calc(100dvh_-_205px),720px)]
      md:h-[clamp(460px,calc(100dvh_-_156px),780px)] lg:h-[clamp(460px,calc(100dvh_-_104px),780px)]">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col [&>p[role=alert]]:m-4">
        <div className="flex min-w-0 shrink-0 items-center gap-3 border-b-[1px] border-slate-200 p-4 sm:px-6">
          <Button
            asChild variant="ghost" size="icon-lg"
            className="size-10 rounded-full border-slate-200 bg-white text-[#225789]! shadow-xs hover:border-blue-200 hover:bg-blue-50
              hover:text-[#064d99] focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600
              focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
              motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none
              motion-reduce:active:translate-none!"
          >
            <Link href="/messages" aria-label="Back to conversations">
              <ArrowLeft className="size-[20px]" />
            </Link>
          </Button>
          {peer ? (
            <Link
              href={`/profile/${peer.id}`}
              className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
                [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
                motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:hover:[&_[data-slot=avatar]]:scale-[1.035]"
            >
              <ProfileAvatar user={peer} size="sm" />
              <h2 className="text-base font-semibold tracking-tight text-[#10243e] sm:text-lg line-clamp-2 wrap-anywhere">{peer.firstName} {peer.lastName}</h2>
            </Link>
          ) : <h2 className="text-base font-semibold tracking-tight text-[#10243e] sm:text-lg">Messaging</h2>}
        </div>
        {!messages && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load messages</p>}
        {messages && messages.length === 0 && <p className="flex flex-col items-center justify-center gap-4 px-4 py-10 text-center text-[15px] font-medium text-[#526174] flex-1
          bg-[#f8fbfe]">Суҳбат нест</p>}
        {messages && messages.length > 0 && (
          <ul className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 sm:gap-3 overflow-y-auto overscroll-contain bg-[#f8fbfe] p-4 [scrollbar-width:thin] sm:p-6" aria-live="polite">
            {messages.map((el) => (
              <li
                key={el.id}
                className={el.senderId === user?.id
                  ? "max-w-[90%] shrink-0 rounded-2xl px-3 py-2 text-[15px] leading-[22px] sm:px-4 sm:py-2.5 sm:leading-6 whitespace-pre-wrap wrap-anywhere sm:max-w-[74%] self-end rounded-br-[5px] bg-linear-to-br from-[#0a69c6] to-[#0756ac] text-white shadow-[inset_0_1px_0_#ffffff38,0_2px_4px_#0756ac22]"
                  : "max-w-[90%] shrink-0 rounded-2xl px-3 py-2 text-[15px] leading-[22px] sm:px-4 sm:py-2.5 sm:leading-6 whitespace-pre-wrap wrap-anywhere sm:max-w-[74%] self-start rounded-bl-[5px] border border-[#dce6ef] bg-white text-[#10243e] shadow-[0_2px_3px_#1034560a]"}
              >
                {el.text}
              </li>
            ))}
          </ul>
        )}
        <div hidden={!messages} className="shrink-0 border-t-[1px] border-slate-200 p-4 sm:p-5">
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
    <form onSubmit={handleSubmit} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 sm:gap-3">
      <div className="flex min-w-0 flex-col gap-2 text-slate-700 focus-within:text-[#0757a7]">
        <Label htmlFor="message-text">Message</Label>
        <Textarea className="min-h-12 max-h-[min(144px,18dvh)] resize-none min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base!
          text-slate-900 shadow-[inset_0_2px_3px_#132c4e0a] transition-[background-color,border-color,box-shadow] duration-[160ms]
          focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 motion-reduce:transition-none" id="message-text" name="text" required minLength={1} disabled={saving} onKeyDown={handleKeyDown} />
      </div>
      {error && <p role="alert" className="col-span-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
      <div className="col-start-2 row-start-1 flex justify-end pb-1">
        <Button
          type="submit"
          className="group h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-3 sm:px-5 text-white font-semibold!
            shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
            active:shadow-[inset_0_2px_5px_#002f6659] disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100
            disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none focus-visible:border-blue-700 focus-visible:ring-2
            focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms]
            motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98]
            motion-reduce:transition-none motion-reduce:active:translate-none! relative isolate overflow-hidden before:pointer-events-none
            before:absolute before:inset-0 before:-translate-x-[100%]
            before:bg-[image:linear-gradient(112deg,transparent_32%,#ffffff38_50%,transparent_68%)]
            motion-safe:hover:before:translate-x-[100%] motion-safe:hover:before:transition-transform
            motion-safe:hover:before:duration-[350ms]"
          disabled={saving}
        >
          <SendHorizontal className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:translate-x-[2px]" />
          Send
        </Button>
      </div>
    </form>
  )
}
