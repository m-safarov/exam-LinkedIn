// OWNER: DEV 1 — Profile header displaying user name, headline, location, and about summary.
"use client"

import { MapPin } from "lucide-react"
import { useState } from "react"
import EditProfileModal from "@/components/profile/EditProfileModal"
import ProfileActions from "@/components/profile/ProfileActions"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import ProfileCover from "@/components/profile/ProfileCover"
import { Card } from "@/components/ui/card"
import type { User } from "@/types"

interface ProfileHeaderProps {
  profile: User
  isOwner: boolean
}

export default function ProfileHeader({ profile, isOwner }: ProfileHeaderProps) {
  const [editOpen, setEditOpen] = useState(false)

  return (
    <>
      <Card className="relative gap-0 rounded-[20px] border border-[#dce2e8] bg-white py-0 shadow-[0_2px_3px_#14385b08,0_10px_24px_-16px_#13355645] ring-0">
        <ProfileCover coverUrl={profile.coverUrl} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        <div className="px-5 pb-6 md:px-8 md:pb-8">
          <div className="relative -mt-16 w-fit rounded-full border-4 border-white bg-white
            shadow-[0_0_0_1px_#10243e12,0_3px_5px_#10243e20,0_12px_24px_-10px_#10243e50] md:-mt-24
            motion-safe:transition-transform motion-safe:duration-[240ms] motion-safe:ease-out motion-safe:hover:scale-[1.035]
            [&_[data-slot=avatar-fallback]]:bg-[image:radial-gradient(ellipse_at_24%_6%,#499bd4,#0e5aa5_47%,#092b59)]">
            <ProfileAvatar user={profile} size="lg" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight wrap-anywhere text-[#10243e] md:text-3xl">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="mt-1 text-base wrap-anywhere text-slate-700 md:text-lg">{profile.headline}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm wrap-anywhere text-slate-600 [&:has(span:empty)]:hidden">
            <MapPin className="size-4 shrink-0 text-[#526174]" />
            <span className="empty:hidden">{profile.location}</span>
          </p>
          <ProfileActions key={profile.id} profileId={profile.id} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        </div>
      </Card>
      {profile.about && (
        <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
          md:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">About</h2>
          <p className="mt-3 text-[15px] leading-7 whitespace-pre-line wrap-break-word text-slate-800">
            {profile.about}
          </p>
        </Card>
      )}
      {editOpen && <EditProfileModal profile={profile} onClose={() => setEditOpen(false)} />}
    </>
  )
}
