// OWNER: DEV 2 — Unread notification counter badge rendered inside the shared Header.
"use client"

import { CheckCheck } from "lucide-react"
import { useTranslations } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getNotifications, markAllRead } from "@/server/notifications.server.actions"

export default function NotificationBadge() {
  const t = useTranslations("Notifications")
  const [count, setCount] = useState(0)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    let active = true
    const load = async () => {
      const data = await getNotifications()
      if (active && data) setCount(data.unreadCount)
    }

    load()
    const timer = setInterval(async () => {
      await load()
      if (active && pathname === "/notifications") router.refresh()
    }, 30000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [pathname, router])

  if (count === 0) return null

  return (
    <Badge
      role="status"
      aria-label={t("unreadCount", { count })}
      className="absolute top-1 left-1/2 h-5 min-w-5 rounded-full border-white bg-red-700 px-1 text-xs font-semibold text-white"
    >
      {count}
    </Badge>
  )
}

interface MarkAllReadButtonProps {
  disabled: boolean
}

export function MarkAllReadButton({ disabled }: MarkAllReadButtonProps) {
  const t = useTranslations("Notifications")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const handleMarkAllRead = async () => {
    setError("")
    setSaving(true)
    const message = await markAllRead()
    setSaving(false)
    if (message) setError(message)
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Button
        type="button"
        className="h-[44px] gap-2 rounded-xl bg-[#ffd8b4] px-4 font-semibold! text-[#29223b] hover:bg-[#ffe5cf]"
        disabled={disabled || saving}
        onClick={handleMarkAllRead}
      >
        <CheckCheck className="size-[18px]" />
        {t("markAll")}
      </Button>
      {error && <p role="alert" className="rounded-lg bg-[#faedf1] px-3 py-2 text-sm text-[#9a334d]">{error}</p>}
    </div>
  )
}
