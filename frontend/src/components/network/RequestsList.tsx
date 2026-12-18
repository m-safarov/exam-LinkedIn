// OWNER: DEV 1 — Incoming pending connection requests list with accept and decline buttons.
"use client"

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
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">Requests</h2>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {requests.length === 0 && <p className="p-4 text-sm text-gray-500">Дархост нест</p>}
      <ul className="divide-y divide-gray-200">
        {requests.map((el) => (
          <li key={el.id} className="flex items-center gap-3 py-4 last:pb-0">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-break-word">
                <Link href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="text-sm text-black/60">{el.user.headline}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              className="rounded-full px-4"
              onClick={() => handleDecline(el.id)}
            >
              Decline
            </Button>
            <Button
              type="button"
              disabled={saving}
              className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
              onClick={() => handleAccept(el.id)}
            >
              Accept
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  )
}
