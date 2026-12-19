// OWNER: DEV 1 — List of user profiles returned from the people search query.
"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import { useTranslations } from "next-intl"
import ProfileCard from "@/components/profile/ProfileCard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { sendRequest } from "@/server/connections.server.actions"
import type { User } from "@/types"

interface SearchResultsProps {
  users: User[]
}

export default function SearchResults({ users }: SearchResultsProps) {
  const t = useTranslations("Search")
  const common = useTranslations("Common")
  const { user } = useAuth()
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleConnect = async (id: number) => {
    setSaving(true)
    const message = await sendRequest(id)
    setSaving(false)
    setError(message ?? "")
  }

  return (
    <Card className="mx-auto w-full max-w-[880px] gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{t("people")}</h2>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
      <ul className="mt-2 divide-y divide-gray-200">
        {users.map((el) => (
          <li
            key={el.id}
            className="flex min-w-0 flex-col gap-3 py-4 last:pb-0 sm:flex-row sm:items-center
              [&>a]:min-w-0 [&>a]:flex-1 [&>a>div]:border-0 [&>a>div]:p-0
              [&_h3]:text-base [&_h3]:whitespace-normal [&_h3]:wrap-anywhere [&>a:hover_h3]:underline
              [&_p]:whitespace-normal [&_p]:wrap-anywhere"
          >
            <ProfileCard user={el} />
            {el.id !== user?.id && el.connection?.status !== "accepted" && (
              <Button
                type="button"
                variant="outline"
                disabled={saving || el.connection !== undefined}
                className="ml-[60px] h-10 self-start rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50 sm:ml-0 sm:self-center"
                onClick={() => handleConnect(el.id)}
              >
                <UserPlus />
                {el.connection ? common("pending") : common("connect")}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  )
}
