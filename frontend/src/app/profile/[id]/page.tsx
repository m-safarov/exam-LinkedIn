// OWNER: DEV 1 — User profile page (/profile/[id]).
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import EducationSection from "@/components/profile/EducationSection"
import ExperienceSection from "@/components/profile/ExperienceSection"
import ProfileActivity from "@/components/profile/ProfileActivity"
import ProfileHeader from "@/components/profile/ProfileHeader"
import ProfileSidebar from "@/components/profile/ProfileSidebar"
import SkillsSection from "@/components/profile/SkillsSection"
import { getMe } from "@/server/auth.server.actions"
import { getPosts } from "@/server/posts.server.actions"
import { getUserById } from "@/server/users.server.actions"

interface ProfilePageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ tab?: string }>
}

export default async function ProfilePage({ params, searchParams }: ProfilePageProps) {
  const t = await getTranslations("Profile")
  const { id } = await params
  const { tab } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")

  const profile = await getUserById(Number(id))
  if (!profile) return <p className="p-4 text-sm text-red-600">{t("notFound")}</p>

  const isOwner = user.id === profile.id
  const posts = await getPosts()

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        <ProfileHeader profile={profile} isOwner={isOwner} />
        <ProfileActivity posts={posts} profile={profile} isOwner={isOwner} tab={tab ?? "posts"} />
        {(isOwner || profile.experience.length > 0) && <ExperienceSection experience={profile.experience} isOwner={isOwner} />}
        {(isOwner || profile.education.length > 0) && <EducationSection education={profile.education} isOwner={isOwner} />}
        {(isOwner || profile.skills.length > 0) && <SkillsSection profile={profile} isOwner={isOwner} />}
      </div>
      <ProfileSidebar profileId={profile.id} />
    </div>
  )
}
