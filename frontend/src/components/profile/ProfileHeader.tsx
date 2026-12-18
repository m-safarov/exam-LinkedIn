// OWNER: DEV 1 — Profile header displaying user name, headline, location, and about summary.
"use client"

import { Building2, CalendarDays, GraduationCap, MapPin, Users } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { Button } from "@/components/ui/button"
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
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const [editOpen, setEditOpen] = useState(false)
  const job = profile.experience.find((el) => !el.endDate)
  const education = profile.education[0]

  return (
    <>
      <Card className="gap-0 rounded-lg border border-gray-300 p-0 ring-0">
        <ProfileCover coverUrl={profile.coverUrl} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        <div className="grid grid-cols-[1fr_auto] items-start gap-x-2 gap-y-3 p-4 md:p-6">
          <div className="relative -mt-[72px] w-fit rounded-full border-4 border-white bg-white md:-mt-[104px]">
            <ProfileAvatar user={profile} size="lg" />
          </div>
          <div className="col-span-full flex min-w-0 flex-col gap-3 wrap-anywhere md:flex-row md:justify-between md:gap-6">
            <div className="min-w-0">
              <h1 className="text-2xl leading-tight font-semibold text-black/90 md:text-3xl">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="mt-1 text-base text-black/90 empty:hidden md:text-lg">{profile.headline}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-black/60">
                <p className="flex items-center gap-1.5 [&:has(span:empty)]:hidden">
                  <MapPin className="size-4 shrink-0" />
                  <span>{profile.location}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <CalendarDays className="size-4 shrink-0" />
                  {t("joined", { date: new Date(profile.createdAt).toLocaleDateString(common("dateLocale"), { month: "long", year: "numeric", timeZone: "UTC" }) })}
                </p>
                <p className="flex items-center gap-1.5">
                  <Users className="size-4 shrink-0" />
                  {t("connections", { count: profile.connectionsCount ?? 0 })} · {t("followers", { count: profile.followersCount ?? 0 })}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm font-medium text-black/90 empty:hidden md:w-[32%] md:shrink-0">
              {job && <p className="flex items-center gap-2"><Building2 className="shrink-0 text-black/60" />{job.company}</p>}
              {education && <p className="flex items-center gap-2"><GraduationCap className="shrink-0 text-black/60" />{education.school}</p>}
            </div>
          </div>
          <ProfileActions key={profile.id} profile={profile} isOwner={isOwner} onEdit={() => setEditOpen(true)} />
        </div>
      </Card>
      {(profile.about || isOwner) && (
        <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <h2 className="text-xl font-semibold text-black/90">{t("about")}</h2>
          <p className="mt-2 text-sm leading-6 whitespace-pre-line wrap-anywhere text-black/90">
            {profile.about || t("aboutEmpty")}
          </p>
          {!profile.about && (
            <Button type="button" variant="outline" className="mt-4 h-10 w-fit rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50" onClick={() => setEditOpen(true)}>
              {t("addSummary")}
            </Button>
          )}
        </Card>
      )}
      {editOpen && <EditProfileModal profile={profile} onClose={() => setEditOpen(false)} />}
    </>
  )
}
