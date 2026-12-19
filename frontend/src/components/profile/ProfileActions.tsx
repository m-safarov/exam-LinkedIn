// OWNER: DEV 1 — Profile action buttons (Edit for own profile, Connect/Message for others).
"use client"

import { useTranslations } from "next-intl"
import Link from "next/link"
import { useState } from "react"
import { Check, Pencil, Plus, SendHorizontal, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { acceptRequest, sendRequest } from "@/server/connections.server.actions"
import { toggleFollow } from "@/server/users.server.actions"
import type { User } from "@/types"

interface ProfileActionsProps {
  profile: User
  isOwner: boolean
  onEdit: () => void
}

export default function ProfileActions({ profile, isOwner, onEdit }: ProfileActionsProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const connection = profile.connection
  const isRequest = connection?.status === "pending" && connection.senderId === profile.id
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleConnect = async () => {
    setSaving(true)
    const message = await sendRequest(profile.id)
    setSaving(false)
    setError(message ?? "")
  }

  const handleAccept = async (id: number) => {
    setSaving(true)
    const message = await acceptRequest(id)
    setSaving(false)
    setError(message ?? "")
  }

  const handleFollow = async () => {
    setSaving(true)
    const message = await toggleFollow(profile.id)
    setSaving(false)
    setError(message ?? "")
  }

  if (isOwner) {
    return (
      <Button
        type="button"
        variant="outline"
        aria-label={t("edit")}
        className="col-start-2 row-start-1 h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        onClick={onEdit}
      >
        <Pencil className="size-[20px]" />
        {t("edit")}
      </Button>
    )
  }

  return (
    <div className="col-span-full min-w-0 md:col-start-2 md:row-start-1 md:justify-self-end">
      <div className="flex flex-wrap gap-2">
        {connection?.status === "accepted" && (
          <Button asChild className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]">
            <Link href={`/messages?user=${profile.id}`}>
              <SendHorizontal />
              {t("message")}
            </Link>
          </Button>
        )}
        {connection && isRequest && (
          <Button
            type="button"
            disabled={saving}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            onClick={() => handleAccept(connection.id)}
          >
            <Check />
            {t("accept")}
          </Button>
        )}
        {connection?.status !== "accepted" && !isRequest && (
          <Button
            type="button"
            disabled={saving || connection !== undefined}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            onClick={handleConnect}
          >
            <UserPlus />
            {connection ? common("pending") : common("connect")}
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          disabled={saving}
          className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
          onClick={handleFollow}
        >
          {profile.following ? <Check /> : <Plus />}
          {profile.following ? t("following") : t("follow")}
        </Button>
      </div>
      {error && <p className="mt-2 text-sm wrap-anywhere text-red-600">{error}</p>}
    </div>
  )
}
