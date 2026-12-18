// OWNER: DEV 1 — Reusable mini profile card component (also imported by Dev 2 on Feed).

import Link from "next/link"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import { Card } from "@/components/ui/card"
import type { User } from "@/types"

interface ProfileCardProps {
  user: User
}

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <Link href={`/profile/${user.id}`}>
      <Card className="flex-row items-center gap-3 rounded-lg border border-gray-300 p-4 ring-0 hover:bg-gray-50">
        <ProfileAvatar user={user} size="sm" />
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold">
            {user.firstName} {user.lastName}
          </h3>
          <p className="truncate text-sm text-black/60">{user.headline}</p>
        </div>
      </Card>
    </Link>
  )
}
