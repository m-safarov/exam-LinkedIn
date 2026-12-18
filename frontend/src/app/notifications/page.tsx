// OWNER: DEV 2 — User notifications feed page (/notifications) stub.
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { MarkAllReadButton } from "@/components/notifications/NotificationBadge"
import NotificationList from "@/components/notifications/NotificationList"
import { Card } from "@/components/ui/card"
import { getMe } from "@/server/auth.server.actions"
import { getNotifications } from "@/server/notifications.server.actions"

export default async function NotificationsPage() {
  const t = await getTranslations("Notifications")
  const user = await getMe()
  if (!user) redirect("/login")

  const data = await getNotifications()

  return (
    <section className="mx-auto w-full max-w-[880px]">
      <Card className="gap-0 rounded-lg border border-gray-300 p-0 ring-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1px] border-gray-200 p-4 md:px-6">
          <h1 className="text-xl font-semibold text-black/90">{t("title")}</h1>
          {data && <MarkAllReadButton disabled={data.unreadCount === 0} />}
        </div>
        {!data && <p role="alert" className="p-4 text-sm text-red-600">{t("loadError")}</p>}
        {data && data.notifications.length === 0 && (
          <div className="flex flex-col items-center p-4 md:p-6">
            <img src="/photos/studio-letters.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
            <p className="p-4 text-sm text-gray-500">{t("empty")}</p>
          </div>
        )}
        {data && data.notifications.length > 0 && <NotificationList notifications={data.notifications} />}
      </Card>
    </section>
  )
}
