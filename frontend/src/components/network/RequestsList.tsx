// OWNER: DEV 1 — Incoming pending connection requests list with accept and decline buttons.
"use client"

import { UserRoundPlus } from "lucide-react"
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
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6">
      <h2 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
        <UserRoundPlus className="size-5 text-[#0a66c2]" />
        Requests
      </h2>
      {error && <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
      {requests.length === 0 && <p className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center mt-1 text-sm wrap-anywhere text-slate-600">Дархост нест</p>}
      <ul className="mt-2 divide-y divide-slate-100">
        {requests.map((el) => (
          <li key={el.id} className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 py-5 last:pb-0 sm:flex
            [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020] [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
            even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
            nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-anywhere text-slate-900">
                <Link className="rounded-md underline-offset-4 hover:text-[#0a66c2]! hover:underline! focus-visible:ring-2 focus-visible:ring-blue-600" href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="mt-1 text-sm wrap-anywhere text-[#526174]">{el.user.headline}</p>
            </div>
            <div className="col-span-2 grid grid-cols-2 gap-3 sm:flex">
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
                  focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                  duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                  motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                onClick={() => handleDecline(el.id)}
              >
                Decline
              </Button>
              <Button
                type="button"
                disabled={saving}
                className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-3 sm:px-5 text-white font-semibold!
                  shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
                  active:shadow-[inset_0_2px_5px_#002f6659]
                  disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100 disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none
                  focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                  duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                  motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                onClick={() => handleAccept(el.id)}
              >
                Accept
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
