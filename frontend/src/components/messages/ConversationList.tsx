// OWNER: DEV 2 — Sidebar list of user conversations with last message and unread count.
"use client"

import { MessageCircle, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Conversation } from "@/types"

interface ConversationListProps {
  conversations: Conversation[] | null
  selectedUserId?: number
}

export default function ConversationList({ conversations, selectedUserId }: ConversationListProps) {
  const [search, setSearch] = useState("")
  const query = search.trim().toLowerCase()
  const filtered = conversations?.filter((el) => (
    `${el.user.firstName} ${el.user.lastName}`.toLowerCase().includes(query)
  ))

  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
      ring-0 md:h-[clamp(460px,calc(100dvh_-_156px),780px)] lg:h-[clamp(460px,calc(100dvh_-_104px),780px)] min-w-0 py-0">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col [&>p[role=alert]]:m-4">
        <div className="relative flex shrink-0 flex-col gap-4 border-b-[1px] border-slate-200 p-4 text-slate-500 focus-within:text-[#0a66c2] lg:p-5">
          <h1 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
            <MessageCircle className="size-5 text-[#0a66c2]" />
            Messaging
          </h1>
          <Label htmlFor="conversation-search" className="sr-only">Search conversations</Label>
          <Search className="pointer-events-none absolute bottom-[29px] left-7 size-[18px] lg:bottom-[33px] lg:left-8" />
          <Input
            className="h-11 pl-10! placeholder:text-[#526174] min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] pr-3! text-base! text-slate-900
              shadow-[inset_0_2px_3px_#132c4e0a] transition-[background-color,border-color,box-shadow] duration-[160ms]
              focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 motion-reduce:transition-none"
            id="conversation-search"
            type="search"
            placeholder="Search conversations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {!filtered && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load conversations</p>}
        {filtered && filtered.length === 0 && (
            <p className="flex flex-col items-center justify-center gap-4 px-4 py-10 text-center text-[15px] font-medium text-[#526174]">
              <MessageCircle className="size-9 text-[#396892]" />
              Суҳбат нест
            </p>
          )}
        {filtered && filtered.length > 0 && (
          <ul className="flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]">
            {filtered.map((el) => (
              <li key={el.user.id} className="[&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
                [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
                even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
                nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
                <Link
                  href={`/messages?user=${el.user.id}`}
                  prefetch={false}
                  aria-current={el.user.id === selectedUserId ? "page" : undefined}
                  className="group block rounded-xl focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Card className="flex-row items-center gap-3 rounded-xl border border-transparent bg-white px-3 py-3.5 ring-0 transition-colors duration-150
                    hover:bg-slate-50 motion-reduce:transition-none
                    group-aria-[current=page]:border-[#d1e4f5] group-aria-[current=page]:bg-[#e9f4ff]
                    group-aria-[current=page]:shadow-[inset_3px_0_0_#0a66c2] motion-safe:[&_[data-slot=avatar]]:transition-transform
                    motion-safe:group-hover:[&_[data-slot=avatar]]:scale-[1.035]">
                    <ProfileAvatar user={el.user} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15px] font-semibold wrap-anywhere text-[#10243e] group-aria-[current=page]:text-[#064d99]">{el.user.firstName} {el.user.lastName}</h2>
                      {el.lastMessage && (
                        <>
                          <p className="mt-0.5 truncate text-sm text-[#526174]">{el.lastMessage.text}</p>
                          <time dateTime={el.lastMessage.createdAt} className="mt-1 block text-xs text-[#526174]">
                            {new Date(el.lastMessage.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                          </time>
                        </>
                      )}
                    </div>
                    {el.unreadCount > 0 && <Badge className="h-6 min-w-6 rounded-full bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-1.5 font-semibold text-white
                      shadow-[inset_0_1px_0_#ffffff50,0_2px_4px_#0a66c224] motion-reduce:transition-none">{el.unreadCount}</Badge>}
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}
