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
    <section aria-labelledby="notifications-title" className="mx-auto flex w-full max-w-[820px] flex-col gap-5 md:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-linear-to-br from-[#302342] to-[#593e6e] p-5 text-white md:gap-6 md:p-8">
        <div className="min-w-0">
          <h1 id="notifications-title" className="font-serif text-4xl leading-none md:text-5xl">{t("title")}</h1>
          {data && data.unreadCount > 0 && <p className="mt-2 text-sm text-[#eee4f7] md:text-base">{t("unreadCount", { count: data.unreadCount })}</p>}
        </div>
        {data && <MarkAllReadButton disabled={data.unreadCount === 0} />}
      </div>
      {!data && <p role="alert" className="rounded-2xl border border-[#eed6dc] bg-white px-5 py-6 text-sm text-[#9a334d] dark:border-[#5c3541] dark:text-[#ffb7c7]">{t("loadError")}</p>}
      {data && data.notifications.length === 0 && (
        <Card className="items-center gap-2 rounded-2xl border border-[#e5dce8] p-6 text-center ring-0 dark:border-[#544760]">
          <img src="/photos/studio-letters.webp" alt="" width={460} height={316} className="h-auto w-full max-w-[160px]" />
          <p className="text-sm text-[#655a72] dark:text-[#c6b9cf]">{t("empty")}</p>
        </Card>
      )}
      {data && data.notifications.length > 0 && <NotificationList notifications={data.notifications} />}
    </section>
  )
}
