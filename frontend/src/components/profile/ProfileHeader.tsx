// OWNER: DEV 1 — Profile header displaying user name, headline, location, and about summary.
"use client"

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
      <Card className="relative gap-0 rounded-lg border border-gray-300 py-0 ring-0">
        <ProfileCover coverUrl={profile.coverUrl} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        <div className="px-4 pb-6 md:px-6">
          <div className="relative -mt-[64px] w-fit rounded-full border-4 border-white bg-white md:-mt-[112px]">
            <ProfileAvatar user={profile} size="lg" />
          </div>
          <h1 className="mt-3 text-2xl font-semibold wrap-break-word text-black/90">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-base wrap-break-word text-black/90">{profile.headline}</p>
          <p className="mt-2 text-sm text-black/60">{profile.location}</p>
          <ProfileActions key={profile.id} profileId={profile.id} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        </div>
      </Card>
      {profile.about && (
        <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <h2 className="text-xl font-semibold text-black/90">About</h2>
          <p className="mt-3 text-sm leading-normal whitespace-pre-line wrap-break-word text-black/90">
            {profile.about}
          </p>
        </Card>
      )}
      {editOpen && <EditProfileModal profile={profile} onClose={() => setEditOpen(false)} />}
    </>
  )
}
