// OWNER: DEV 2 — Renders notification rows with sender avatar, message, time, and unread indicator.
import { MessageSquareText, ThumbsUp, UserPlus, UserRoundCheck } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import type { Notification } from "@/types"

const notificationContent = {
  like: { icon: ThumbsUp, href: "/feed" },
  comment: { icon: MessageSquareText, href: "/feed" },
  request: { icon: UserPlus, href: "/network" },
  accepted: { icon: UserRoundCheck, href: "/profile" },
}

interface NotificationListProps {
  notifications: Notification[]
}

export default function NotificationList({ notifications }: NotificationListProps) {
  const t = useTranslations("Notifications")
  const common = useTranslations("Common")

  return (
    <ul className="divide-y divide-gray-200">
      {notifications.map((el) => {
        const { href, icon: Icon } = notificationContent[el.type]
        return (
          <li key={el.id}>
            <Link
              href={el.type === "accepted" ? `${href}/${el.fromUserId}` : href}
              className="group flex items-center gap-3 p-4 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0a66c2]
                has-[.sr-only]:bg-blue-50 has-[.sr-only]:hover:bg-blue-100 md:gap-4 md:px-6"
            >
              {el.fromUser && <ProfileAvatar user={el.fromUser} size="sm" />}
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-6 wrap-anywhere text-black/90">
                  {el.fromUser && <strong className="font-semibold group-hover:underline">{el.fromUser.firstName} {el.fromUser.lastName} </strong>}
                  {t(el.type)}
                </p>
                <time dateTime={el.createdAt} className="mt-1 flex items-center gap-2 text-xs text-black/60">
                  <Icon className="size-[20px] shrink-0 text-[#0a66c2]" />
                  {new Date(el.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Dushanbe" })}
                </time>
              </div>
              {!el.read && (
                <>
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#0a66c2]" />
                  <span className="sr-only">{t("unread")}</span>
                </>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
