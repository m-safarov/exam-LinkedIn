// OWNER: DEV 1 — Profile action buttons (Edit for own profile, Connect/Message for others).
"use client"

import { useTranslations } from "next-intl"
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
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleConnect = async () => {
    setSaving(true)
    const message = await sendRequest(profileId)
    setSaving(false)
    if (message) return setError(message)

    setPending(true)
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
        <Button
          type="button"
          disabled={saving || pending}
          className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
          onClick={handleConnect}
        >
          <UserPlus />
          {pending ? common("pending") : common("connect")}
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        >
          <Link href={`/messages?user=${profileId}`}>
            <SendHorizontal />
            {t("message")}
          </Link>
        </Button>
      </div>
      {error && <p className="mt-2 text-sm wrap-anywhere text-red-600">{error}</p>}
    </div>
  )
}
