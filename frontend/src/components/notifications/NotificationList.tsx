// OWNER: DEV 2 — Renders notification rows with sender avatar, message, time, and unread indicator.
import Link from "next/link"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Card } from "@/components/ui/card"
import type { Notification } from "@/types"

const notificationContent = {
  like: { href: "/feed", text: "liked your post" },
  comment: { href: "/feed", text: "commented on your post" },
  request: { href: "/network", text: "sent you a connection request" },
  accepted: { href: "/profile", text: "accepted your connection request" },
}

interface NotificationListProps {
  notifications: Notification[]
}

export default function NotificationList({ notifications }: NotificationListProps) {
  return (
    <ul className="flex min-w-0 flex-col gap-2">
      {notifications.map((el) => {
        const { href, text } = notificationContent[el.type]
        return (
          <li key={el.id}>
            <Link href={el.type === "accepted" ? `${href}/${el.fromUserId}` : href} className="block rounded-lg">
              <Card className="flex-row items-center gap-3 rounded-lg border border-gray-300 p-4 ring-0 hover:bg-gray-50">
                {el.fromUser && <ProfileAvatar user={el.fromUser} size="sm" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-black/90 wrap-break-word">
                    {el.fromUser && <strong>{el.fromUser.firstName} {el.fromUser.lastName} </strong>}
                    {text}
                  </p>
                  <time dateTime={el.createdAt} className="text-sm text-black/60">
                    {new Date(el.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                  </time>
                </div>
                {!el.read && (
                  <>
                    <span aria-hidden="true" className="size-[8px] shrink-0 rounded-full bg-[#0a66c2]" />
                    <span className="sr-only">Unread</span>
                  </>
                )}
              </Card>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
