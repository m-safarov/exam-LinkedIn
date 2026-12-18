// OWNER: DEV 2 — Unread notification counter badge rendered inside the shared Header.
"use client"

import { CheckCheck } from "lucide-react"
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
      className="absolute top-[3px] right-[2px] h-5 min-w-[20px] rounded-full border-white bg-linear-to-b from-[#d73147] to-[#ac182c] px-1
        text-xs font-bold text-white shadow-[0_1px_3px_#80172d40] motion-reduce:transition-none lg:right-[21px]"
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
    <div className="flex min-w-0 flex-col gap-2 max-sm:w-full sm:items-start">
      <Button
        type="button"
        variant="outline"
        className="group h-11 rounded-xl border-[#c0d5e7] bg-white px-4 font-semibold! text-[#0757a7]! shadow-[0_2px_2px_#0a416210]
          hover:border-[#0a66c2] hover:bg-blue-50 active:shadow-none disabled:border-slate-200 disabled:bg-slate-50
          disabled:text-slate-600! disabled:opacity-100 focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600
          focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
          motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none
          motion-reduce:active:translate-none!"
        disabled={disabled || saving}
        onClick={handleMarkAllRead}
      >
        <CheckCheck className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:-translate-y-px" />
        Mark all as read
      </Button>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
    </div>
  )
}
