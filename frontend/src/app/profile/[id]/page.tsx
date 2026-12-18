// OWNER: DEV 1 — User profile page (/profile/[id]).
import { redirect } from "next/navigation"
import EducationSection from "@/components/profile/EducationSection"
import ExperienceSection from "@/components/profile/ExperienceSection"
import ProfileHeader from "@/components/profile/ProfileHeader"
import ProfileSidebar from "@/components/profile/ProfileSidebar"
import SkillsSection from "@/components/profile/SkillsSection"
import { getMe } from "@/server/auth.server.actions"
import { getUserById } from "@/server/users.server.actions"

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getMe()
  if (!user) redirect("/login")

  const profile = await getUserById(Number(id))
  if (!profile) return <p className="p-4 text-sm text-red-600">User not found</p>

  const isOwner = user.id === profile.id

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        <ProfileHeader profile={profile} isOwner={isOwner} />
        <ExperienceSection experience={profile.experience} isOwner={isOwner} />
        <EducationSection education={profile.education} isOwner={isOwner} />
        <SkillsSection skills={profile.skills} isOwner={isOwner} />
      </div>
      <ProfileSidebar />
    </div>
  )
}
