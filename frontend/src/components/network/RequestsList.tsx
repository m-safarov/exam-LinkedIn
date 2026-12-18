// OWNER: DEV 1 — Incoming pending connection requests list with accept and decline buttons.
"use client"

import { UserRoundPlus } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { useState } from "react"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { acceptRequest, declineRequest } from "@/server/connections.server.actions"
import type { Connection } from "@/types"

interface RequestsListProps {
  requests: Connection[]
}

export default function RequestsList({ requests }: RequestsListProps) {
  const t = useTranslations("Network")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleAccept = async (id: number) => {
    setSaving(true)
    const message = await acceptRequest(id)
    setSaving(false)
    setError(message ?? "")
  }

  const handleDecline = async (id: number) => {
    setSaving(true)
    const message = await declineRequest(id)
    setSaving(false)
    setError(message ?? "")
  }

  return (
    <Card className="relative gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-black/90">
        <UserRoundPlus className="size-5 text-black/60" />
        {t("requests")}
      </h2>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {requests.length === 0 && (
        <div>
          <p className="pt-2 pr-24 text-sm text-gray-500">{t("noRequests")}</p>
          <img src="/photos/studio-letters.webp" alt="" width={460} height={316} className="absolute top-1/2 right-4 h-auto w-20 -translate-y-1/2 md:right-6 md:w-28" />
        </div>
      )}
      <ul className="divide-y divide-gray-200">
        {requests.map((el) => (
          <li key={el.id} className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 py-4 last:pb-0 sm:flex">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-anywhere">
                <Link className="hover:text-[#0a66c2]! hover:underline" href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="text-sm wrap-anywhere text-black/60">{el.user.headline}</p>
            </div>
            <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex">
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                className="h-10 rounded-full px-4"
                onClick={() => handleDecline(el.id)}
              >
                {t("decline")}
              </Button>
              <Button
                type="button"
                disabled={saving}
                className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
                onClick={() => handleAccept(el.id)}
              >
                {t("accept")}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
