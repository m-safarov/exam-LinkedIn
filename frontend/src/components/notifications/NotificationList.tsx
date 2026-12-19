// OWNER: DEV 2 — Renders notification rows with sender avatar, message, time, and unread indicator.
import { ChevronRight, MessageSquareText, ThumbsUp, UserPlus, UserRoundCheck } from "lucide-react"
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
    <ul className="flex min-w-0 flex-col gap-3">
      {notifications.map((el) => {
        const { href, icon: Icon } = notificationContent[el.type]
        return (
          <li key={el.id}>
            <Link
              href={el.type === "accepted" ? `${href}/${el.fromUserId}` : href}
              className={el.read
                ? "group flex items-center gap-3 rounded-2xl border border-[#e5dce8] bg-white p-4 hover:bg-[#fbf9fc] md:gap-4 dark:border-[#544760] dark:hover:bg-[#30263c]"
                : "group flex items-center gap-3 rounded-2xl border border-[#d8c9e6] bg-[#f3edf8] p-4 hover:bg-[#ede3f4] md:gap-4 dark:border-[#665478] dark:bg-[#372a45] dark:hover:bg-[#443255]"}
            >
              <div className="relative flex size-[48px] shrink-0 items-center justify-center">
                {el.fromUser && <ProfileAvatar user={el.fromUser} size="sm" />}
                <span className="absolute bottom-[0px] right-[0px] flex size-[24px] items-center justify-center rounded-full bg-[#573a78] text-white ring-2 ring-white">
                  <Icon aria-hidden="true" className="size-[14px]" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed wrap-anywhere text-[#29223b] md:text-base dark:text-[#eee4f7]">
                  {el.fromUser && <strong className="font-semibold group-hover:underline">{el.fromUser.firstName} {el.fromUser.lastName} </strong>}
                  {t(el.type)}
                </p>
                <time dateTime={el.createdAt} className="text-xs text-[#655a72] md:text-sm dark:text-[#c6b9cf]">
                  {new Date(el.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Dushanbe" })}
                </time>
              </div>
              {!el.read && (
                <>
                  <span aria-hidden="true" className="size-[8px] shrink-0 rounded-full bg-[#573a78] dark:bg-[#d9c0f5]" />
                  <span className="sr-only">{t("unread")}</span>
                </>
              )}
              <ChevronRight aria-hidden="true" className="size-[16px] shrink-0 text-[#655a72] group-hover:text-[#573a78] dark:text-[#c6b9cf] dark:group-hover:text-[#e7d2f8]" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
