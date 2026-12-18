// OWNER: DEV 2 — Renders notification rows with sender avatar, message, time, and unread indicator.
import { MessageSquareText, ThumbsUp, UserPlus, UserRoundCheck } from "lucide-react"
import Link from "next/link"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Card } from "@/components/ui/card"
import type { Notification } from "@/types"

const notificationContent = {
  like: { icon: ThumbsUp, href: "/feed", text: "liked your post" },
  comment: { icon: MessageSquareText, href: "/feed", text: "commented on your post" },
  request: { icon: UserPlus, href: "/network", text: "sent you a connection request" },
  accepted: { icon: UserRoundCheck, href: "/profile", text: "accepted your connection request" },
}

interface NotificationListProps {
  notifications: Notification[]
}

export default function NotificationList({ notifications }: NotificationListProps) {
  return (
    <ul className="min-w-0 space-y-1 p-2 sm:p-3">
      {notifications.map((el) => {
        const { href, text, icon: Icon } = notificationContent[el.type]
        return (
          <li key={el.id} className="[&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
            [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
            even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
            nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
            <Link href={el.type === "accepted" ? `${href}/${el.fromUserId}` : href}
              className="group block rounded-xl focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              <Card className="flex-row items-center gap-3 rounded-xl bg-white px-3 py-4 ring-0 transition-colors duration-200 hover:bg-slate-50 sm:gap-4
                sm:px-4 sm:py-5
                has-[.sr-only]:bg-[#eff7ff] has-[.sr-only]:hover:bg-[#e4f1ff] motion-reduce:transition-none
                motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:group-hover:[&_[data-slot=avatar]]:scale-[1.035]">
                {el.fromUser && <ProfileAvatar user={el.fromUser} size="sm" />}
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-6 wrap-anywhere text-slate-700">
                    {el.fromUser && <strong className="font-semibold text-[#10243e] group-hover:text-[#0757a7]">{el.fromUser.firstName} {el.fromUser.lastName} </strong>}
                    {text}
                  </p>
                  <time dateTime={el.createdAt} className="mt-1.5 flex items-center gap-2 text-[13px] text-[#526174]">
                    <Icon className="size-4 shrink-0 text-[#28659d] motion-safe:transition-transform motion-safe:group-hover:rotate-[-6deg]" />
                    {new Date(el.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                  </time>
                </div>
                {!el.read && (
                  <>
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#0a66c2] shadow-[0_0_0_4px_#dceeff]" />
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
