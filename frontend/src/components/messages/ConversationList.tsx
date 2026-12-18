// OWNER: DEV 2 — Sidebar list of user conversations with last message and unread count.
"use client"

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
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-3">
          <h1 className="text-xl font-semibold text-black/90">Messaging</h1>
          <Label htmlFor="conversation-search" className="sr-only">Search conversations</Label>
          <Input
            id="conversation-search"
            type="search"
            placeholder="Search conversations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {!filtered && <p role="alert" className="p-4 text-sm text-red-600">Could not load conversations</p>}
        {filtered && filtered.length === 0 && <p className="p-4 text-sm text-gray-500">Суҳбат нест</p>}
        {filtered && filtered.length > 0 && (
          <ul className="flex max-h-[65vh] flex-col gap-2 overflow-y-auto">
            {filtered.map((el) => (
              <li key={el.user.id}>
                <Link
                  href={`/messages?user=${el.user.id}`}
                  prefetch={false}
                  aria-current={el.user.id === selectedUserId ? "page" : undefined}
                  className="group block rounded-lg"
                >
                  <Card className="flex-row items-center gap-3 rounded-lg border border-gray-300 p-4 ring-0 hover:bg-gray-50 group-aria-[current=page]:bg-blue-50">
                    <ProfileAvatar user={el.user} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-base font-semibold wrap-break-word">{el.user.firstName} {el.user.lastName}</h2>
                      {el.lastMessage && (
                        <>
                          <p className="truncate text-sm text-black/60">{el.lastMessage.text}</p>
                          <time dateTime={el.lastMessage.createdAt} className="text-xs text-black/60">
                            {new Date(el.lastMessage.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                          </time>
                        </>
                      )}
                    </div>
                    {el.unreadCount > 0 && <Badge className="bg-[#0a66c2] text-white">{el.unreadCount}</Badge>}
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
