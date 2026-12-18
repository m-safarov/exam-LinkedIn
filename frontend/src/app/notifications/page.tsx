// OWNER: DEV 2 — User notifications feed page (/notifications) stub.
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
    <section className="mx-auto w-full max-w-2xl">
      <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-xl font-semibold text-black/90">Notifications</h1>
            {data && <MarkAllReadButton disabled={data.unreadCount === 0} />}
          </div>
          {!data && <p role="alert" className="p-4 text-sm text-red-600">Could not load notifications</p>}
          {data && data.notifications.length === 0 && <p className="p-4 text-sm text-gray-500">Огоҳӣ нест</p>}
          {data && data.notifications.length > 0 && <NotificationList notifications={data.notifications} />}
        </div>
      </Card>
    </section>
  )
}
