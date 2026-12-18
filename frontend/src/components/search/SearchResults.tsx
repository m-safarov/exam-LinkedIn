// OWNER: DEV 1 — List of user profiles returned from the people search query.
"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import ProfileCard from "@/components/profile/ProfileCard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { sendRequest } from "@/server/connections.server.actions"
import type { User } from "@/types"

interface SearchResultsProps {
  users: User[]
}

export default function SearchResults({ users }: SearchResultsProps) {
  const [pendingIds, setPendingIds] = useState<number[]>([])
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleConnect = async (id: number) => {
    setSaving(true)
    const message = await sendRequest(id)
    setSaving(false)
    setError(message ?? "")
    if (message) return

    setPendingIds([...pendingIds, id])
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">People</h2>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {users.map((el) => (
          <div key={el.id} className="flex min-w-0 flex-col gap-2">
            <ProfileCard user={el} />
            <Button
              type="button"
              variant="outline"
              disabled={saving || pendingIds.includes(el.id)}
              className="rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
              onClick={() => handleConnect(el.id)}
            >
              <UserPlus />
              {pendingIds.includes(el.id) ? "Pending" : "Connect"}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
