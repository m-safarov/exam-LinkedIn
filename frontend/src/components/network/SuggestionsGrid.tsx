// OWNER: DEV 1 — Grid of suggested people with Connect button.
"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import { useTranslations } from "next-intl"
import ProfileCard from "@/components/profile/ProfileCard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { sendRequest } from "@/server/connections.server.actions"
import type { User } from "@/types"

interface SuggestionsGridProps {
  users: User[]
}

export default function SuggestionsGrid({ users }: SuggestionsGridProps) {
  const common = useTranslations("Common")
  const [pendingId, setPendingId] = useState<number | null>(null)
  const [error, setError] = useState("")

  const handleConnect = async (id: number) => {
    setPendingId(id)
    const message = await sendRequest(id)
    setPendingId(null)
    setError(message ?? "")
  }

  if (users.length === 0) return null

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{common("suggestions")}</h2>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((el) => (
          <Card key={el.id} className="min-w-0 gap-4 rounded-lg border border-gray-300 p-4 ring-0 hover:border-slate-400">
            <div className="mb-auto [&>a>div]:flex-col [&>a>div]:border-0 [&>a>div]:p-0 [&>a>div]:text-center [&>a>div]:hover:bg-transparent [&_[data-slot=avatar]]:size-[72px]">
              <ProfileCard user={el} details />
            </div>
            <Button
              type="button"
              variant="outline"
              disabled={pendingId !== null}
              className="w-full h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
              onClick={() => handleConnect(el.id)}
            >
              <UserPlus />
              {pendingId === el.id ? common("pending") : common("connect")}
            </Button>
          </Card>
        ))}
      </div>
    </Card>
  )
}
