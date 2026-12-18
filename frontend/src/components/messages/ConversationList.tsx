// OWNER: DEV 2 — Sidebar list of user conversations with last message and unread count.
"use client"

import { Search } from "lucide-react"
import { useTranslations } from "next-intl"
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
  const t = useTranslations("Messages")
  const common = useTranslations("Common")
  const [search, setSearch] = useState("")
  const query = search.trim().toLowerCase()
  const filtered = conversations?.filter((el) => (
    `${el.user.firstName} ${el.user.lastName}`.toLowerCase().includes(query)
  ))

  return (
    <Card className="min-w-0 gap-0 rounded-lg border border-gray-300 p-0 ring-0 md:h-[clamp(420px,calc(100dvh_-_112px),780px)]">
      <div className="flex flex-col gap-3 border-b-[1px] border-gray-200 p-4">
        <h1 className="text-xl font-semibold text-black/90">{t("title")}</h1>
        <div className="relative flex flex-col gap-1">
          <Label htmlFor="conversation-search" className="sr-only">{t("search")}</Label>
          <Search className="pointer-events-none absolute top-3 left-3 size-[16px] text-black/60" />
          <Input
            className="h-10 rounded-full! border-gray-300! pl-9! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100"
            id="conversation-search"
            type="search"
            placeholder={t("search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      {!filtered && <p role="alert" className="p-4 text-sm text-red-600">{t("conversationsError")}</p>}
      {filtered && filtered.length === 0 && (
        <div className="flex flex-col items-center p-4 md:p-6">
          <img src="/photos/studio-letters.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
          <p className="p-4 text-sm text-gray-500">{t("empty")}</p>
        </div>
      )}
      {filtered && filtered.length > 0 && (
        <ul className="min-h-0 divide-y divide-gray-200 overflow-y-auto overscroll-contain">
          {filtered.map((el) => (
            <li key={el.user.id}>
              <Link
                href={`/messages?user=${el.user.id}`}
                prefetch={false}
                aria-current={el.user.id === selectedUserId ? "page" : undefined}
                className="flex items-center gap-3 border-l-[3px] border-transparent p-4 pl-3 hover:bg-gray-50
                  aria-[current=page]:border-[#0a66c2] aria-[current=page]:bg-blue-50
                  focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0a66c2]"
              >
                <ProfileAvatar user={el.user} size="sm" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold wrap-anywhere text-black/90">{el.user.firstName} {el.user.lastName}</h2>
                  {el.lastMessage && (
                    <>
                      <p className="truncate text-sm text-black/60">{el.lastMessage.text}</p>
                      <time dateTime={el.lastMessage.createdAt} className="mt-1 block text-xs text-black/60">
                        {new Date(el.lastMessage.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Dushanbe" })}
                      </time>
                    </>
                  )}
                </div>
                {el.unreadCount > 0 && (
                  <Badge className="h-6 min-w-6 rounded-full bg-[#0a66c2] px-1.5 font-semibold text-white">{el.unreadCount}</Badge>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
