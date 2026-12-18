// OWNER: DEV 2 — Unread notification counter badge rendered inside the shared Header.
"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getNotifications, markAllRead } from "@/server/notifications.server.actions"

export default function NotificationBadge() {
  const [count, setCount] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    let active = true
    const load = async () => {
      const data = await getNotifications()
      if (active && data) setCount(data.unreadCount)
    }

    load()
    const timer = setInterval(load, 30000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [pathname])

  if (count === 0) return null

  return (
    <Badge
      role="status"
      aria-label={`${count} unread notifications`}
      className="absolute top-[4px] right-[2px] min-w-[18px] bg-red-600 px-1 text-white lg:right-[21px]"
    >
      {count}
    </Badge>
  )
}

interface MarkAllReadButtonProps {
  disabled: boolean
}

export function MarkAllReadButton({ disabled }: MarkAllReadButtonProps) {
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
    <div className="flex flex-col items-start gap-2">
      <Button
        type="button"
        variant="outline"
        className="rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        disabled={disabled || saving}
        onClick={handleMarkAllRead}
      >
        Mark all as read
      </Button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
