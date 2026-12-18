// OWNER: DEV 1 — List of user profiles returned from the people search query.
"use client"

import { useState } from "react"
import { Search, UserPlus } from "lucide-react"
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
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-4 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6 mx-auto w-full max-w-[880px] md:px-8">
      <h2 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
        <Search className="size-5 shrink-0 text-[#0a66c2]" />
        People
      </h2>
      {error && <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
      <div className="mt-4 divide-y divide-slate-200 border-t-[1px] border-slate-200">
        {users.map((el) => (
          <div key={el.id} className="flex min-w-0 flex-col gap-3 py-4 transition-colors hover:bg-slate-50 focus-within:bg-slate-50 sm:flex-row sm:items-center
            sm:gap-5 sm:px-2 sm:py-5 motion-reduce:transition-none
            [&>a]:min-w-0 [&>a]:flex-1 [&>a]:rounded-lg [&>a]:focus-visible:ring-2 [&>a]:focus-visible:ring-blue-600
            [&>a>div]:items-start [&>a>div]:gap-3 [&>a>div]:rounded-none [&>a>div]:border-0 [&>a>div]:bg-transparent [&>a>div]:p-0
            sm:[&>a>div]:gap-4
            [&_h3]:text-base [&_h3]:whitespace-normal [&_h3]:wrap-anywhere [&_h3]:text-[#10243e] [&>a:hover_h3]:text-[#0a66c2]
            [&>a:hover_h3]:underline
            [&_p]:mt-1 [&_p]:line-clamp-2 [&_p]:whitespace-normal [&_p]:wrap-anywhere [&_p]:text-[#526174]
            [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020] [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
            even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
            nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)] sm:[&_[data-slot=avatar]]:size-14
            motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:[&>a:hover_[data-slot=avatar]]:scale-[1.035]">
            <ProfileCard user={el} />
            <Button
              type="button"
              variant="outline"
              disabled={saving || pendingIds.includes(el.id)}
              className="ml-[60px] min-w-[126px] self-start sm:ml-0 sm:self-center h-11 rounded-xl border-[#c0d5e7] bg-white px-4 font-semibold!
                text-[#0757a7]! shadow-[0_2px_2px_#0a416210]
                hover:border-[#0a66c2] hover:bg-blue-50 active:shadow-none disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-600!
                disabled:opacity-100
                focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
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
