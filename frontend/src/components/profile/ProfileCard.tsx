// OWNER: DEV 1 — Reusable mini profile card component (also imported by Dev 2 on Feed).

import Link from "next/link"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Card } from "@/components/ui/card"
import type { User } from "@/types"

interface ProfileCardProps {
  user: User
  details?: boolean
}

export default function ProfileCard({ user, details = false }: ProfileCardProps) {
  const company = user.experience.find((el) => !el.endDate)?.company
  const school = user.education[0]?.school

  return (
    <Link href={`/profile/${user.id}`}>
      <Card className="flex-row items-center gap-3 rounded-lg border border-gray-300 p-4 ring-0 hover:bg-gray-50">
        <ProfileAvatar user={user} size="sm" />
        <div className="min-w-0">
          <h3 className="text-base font-semibold wrap-anywhere hover:text-[#0a66c2]">
            {user.firstName} {user.lastName}
          </h3>
          {user.headline && <p className="line-clamp-2 text-sm wrap-anywhere text-black/60">{user.headline}</p>}
          {details && user.location && <p className="mt-1 text-xs wrap-anywhere text-black/60">{user.location}</p>}
          {details && (company || school) && (
            <p className="mt-2 text-sm font-medium wrap-anywhere text-black/90">{company || school}</p>
          )}
        </div>
      </Card>
    </Link>
  )
}
