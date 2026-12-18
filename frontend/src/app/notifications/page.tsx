// OWNER: DEV 2 — User notifications feed page (/notifications) stub.
import { Bell, BellOff } from "lucide-react"
import { redirect } from "next/navigation"
import { MarkAllReadButton } from "@/components/notifications/NotificationBadge"
import NotificationList from "@/components/notifications/NotificationList"
import { Card } from "@/components/ui/card"
import { getMe } from "@/server/auth.server.actions"
import { getNotifications } from "@/server/notifications.server.actions"

export default async function NotificationsPage() {
  const user = await getMe()
  if (!user) redirect("/login")

  const data = await getNotifications()

  return (
    <section className="mx-auto w-full max-w-[880px]">
      <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
        ring-0 p-0">
        <div className="flex min-w-0 flex-col [&>p]:m-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1px] border-slate-200 bg-linear-to-br from-white to-[#f1f7fc] px-4
            py-5 sm:px-6 sm:py-6">
            <h1 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
              <Bell className="size-10 p-2.5 shrink-0 rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200 text-[#0960aa]
                shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]" />
              Notifications
            </h1>
            {data && <MarkAllReadButton disabled={data.unreadCount === 0} />}
          </div>
          {!data && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load notifications</p>}
          {data && data.notifications.length === 0 && (
            <p className="flex flex-col items-center justify-center gap-4 px-4 py-10 text-center text-[15px] font-medium text-[#526174]">
              <BellOff className="size-9 text-[#396892]" />
              Огоҳӣ нест
            </p>
          )}
          {data && data.notifications.length > 0 && <NotificationList notifications={data.notifications} />}
        </div>
      </Card>
    </section>
  )
}
