// OWNER: DEV 1 — Grid of suggested people with Connect button.
"use client"

import { useState } from "react"
import { Users, UserPlus } from "lucide-react"
import ProfileCard from "@/components/profile/ProfileCard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { sendRequest } from "@/server/connections.server.actions"
import type { User } from "@/types"

interface SuggestionsGridProps {
  users: User[]
}

export default function SuggestionsGrid({ users }: SuggestionsGridProps) {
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
    <Card className="gap-0 overflow-visible rounded-none bg-transparent px-0 py-1 text-slate-900 ring-0">
      <h2 className="flex items-center gap-3 px-1 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
        <Users className="size-5 shrink-0 text-[#0a66c2]" />
        People you may know
      </h2>
      {error && <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((el) => (
          <div key={el.id} className="flex min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-[#d7dfe9] bg-white p-4
            shadow-[0_2px_4px_#112f500c,0_9px_16px_-14px_#143d6950]
            transition duration-200 ease-out hover:border-[#aac7e1] hover:shadow-[0_4px_6px_-4px_#16436b24,0_12px_22px_-12px_#16436b4a]
            motion-reduce:transition-none
            motion-safe:lg:hover:-translate-y-[2px] motion-safe:lg:hover:transform-[perspective(1000px)_rotateX(1.5deg)_rotateY(-1deg)]
            motion-safe:lg:even:hover:transform-[perspective(1000px)_rotateX(1.5deg)_rotateY(1deg)]
            [&>a]:-m-4 [&>a]:mb-auto [&>a]:rounded-2xl [&>a]:focus-visible:outline-2 [&>a]:focus-visible:outline-offset-[-3px]
            [&>a]:focus-visible:outline-blue-600
            [&>a>div]:flex-col [&>a>div]:gap-3 [&>a>div]:rounded-none [&>a>div]:border-0 [&>a>div]:bg-white [&>a>div]:pt-7 [&>a>div]:pb-0
            [&>a>div]:text-center
            [&>a>div]:bg-[image:radial-gradient(ellipse_90%_200%_at_5%_-70%,#b2d8fa_51%,#e4f6ff_54%,transparent_55%),linear-gradient(128deg,#3671ab,#84b7db_54%,#c0e2fb)]
            even:[&>a>div]:bg-[image:radial-gradient(ellipse_110%_230%_at_85%_187%,#458587_48%,#a3dfd6_59%,transparent_60%),linear-gradient(145deg,#9ccac5,#ddf6ec)]
            nth-[3n]:[&>a>div]:bg-[image:radial-gradient(ellipse_95%_206%_at_12%_140%,#8c99c0_35%,#c6cff8_51%,transparent_52%),linear-gradient(143deg,#6d79a0,#dad7f4)]
            [&>a>div]:bg-[size:100%_68px] [&>a>div]:bg-no-repeat [&_h3]:text-base [&_h3]:whitespace-normal [&_h3]:wrap-anywhere
            [&_h3]:text-[#10243e]
            [&_p]:mt-1 [&_p]:line-clamp-2 [&_p]:whitespace-normal [&_p]:wrap-anywhere [&_p]:text-[#526174]
            [&_[data-slot=avatar]]:size-[80px] [&_[data-slot=avatar]]:border-4 [&_[data-slot=avatar]]:border-white
            [&_[data-slot=avatar-fallback]]:text-2xl
            motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:[&>a:hover_[data-slot=avatar]]:scale-[1.035]
            [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020] [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
            even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
            nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
            <ProfileCard user={el} />
            <Button
              type="button"
              variant="outline"
              disabled={pendingId !== null}
              className="h-11 rounded-xl border-[#c0d5e7] bg-white px-4 font-semibold! text-[#0757a7]! shadow-[0_2px_2px_#0a416210]
                hover:border-[#0a66c2] hover:bg-blue-50 active:shadow-none disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-600!
                disabled:opacity-100
                focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
              onClick={() => handleConnect(el.id)}
            >
              <UserPlus />
              {pendingId === el.id ? "Pending" : "Connect"}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
