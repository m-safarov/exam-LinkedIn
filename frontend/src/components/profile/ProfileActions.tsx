// OWNER: DEV 1 — Profile action buttons (Edit for own profile, Connect/Message for others).
"use client"

import Link from "next/link"
import { useState } from "react"
import { Pencil, SendHorizontal, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { sendRequest } from "@/server/connections.server.actions"

interface ProfileActionsProps {
  profileId: number
  isOwner: boolean
  onEdit: () => void
}

export default function ProfileActions({ profileId, isOwner, onEdit }: ProfileActionsProps) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  const handleConnect = async () => {
    const message = await sendRequest(profileId)
    if (message) return setError(message)

    setPending(true)
  }

  if (isOwner) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label="Edit"
        className="absolute top-40 right-5 md:top-60 md:right-8 size-10 rounded-full border-slate-200 bg-white text-[#225789] shadow-xs
          hover:border-blue-200 hover:bg-blue-50 hover:text-[#064d99]
          focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
          duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
          motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
        onClick={onEdit}
      >
        <Pencil className="size-[18px]" />
      </Button>
    )
  }

  return (
    <>
      <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
        <Button
          type="button"
          disabled={pending}
          className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-3 sm:px-5 text-white font-semibold!
            shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
            active:shadow-[inset_0_2px_5px_#002f6659]
            disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100 disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none
            focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
            duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
            motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!
            relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[100%]
            before:bg-[image:linear-gradient(112deg,transparent_32%,#ffffff38_50%,transparent_68%)] motion-safe:hover:before:translate-x-[100%]
            motion-safe:hover:before:transition-transform motion-safe:hover:before:duration-[350ms]"
          onClick={handleConnect}
        >
          <UserPlus />
          {pending ? "Pending" : "Connect"}
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-11 rounded-xl border-[#c0d5e7] bg-white px-3 sm:px-4 font-semibold! text-[#0757a7]! shadow-[0_2px_2px_#0a416210]
            hover:border-[#0a66c2] hover:bg-blue-50 active:shadow-none disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-600!
            disabled:opacity-100
            focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
            duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
            motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
        >
          <Link href={`/messages?user=${profileId}`}>
            <SendHorizontal />
            Message
          </Link>
        </Button>
      </div>
      {error && <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
    </>
  )
}
