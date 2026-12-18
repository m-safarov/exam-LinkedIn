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
        className="absolute top-[112px] right-[16px] rounded-full text-black/60 md:top-[216px]"
        onClick={onEdit}
      >
        <Pencil className="size-[20px]" />
      </Button>
    )
  }

  return (
    <>
      <div className="mt-4 flex gap-2">
        <Button
          type="button"
          disabled={pending}
          className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
          onClick={handleConnect}
        >
          <UserPlus />
          {pending ? "Pending" : "Connect"}
        </Button>
        <Button
          asChild
          variant="outline"
          className="rounded-full border-[#0a66c2] px-4 text-base font-semibold text-[#0a66c2]! hover:bg-blue-50"
        >
          <Link href={`/messages?user=${profileId}`}>
            <SendHorizontal />
            Message
          </Link>
        </Button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </>
  )
}
