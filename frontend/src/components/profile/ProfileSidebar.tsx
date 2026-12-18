// OWNER: DEV 1 — Profile sidebar showing suggested people you may know.
import { getTranslations } from "next-intl/server"
import ProfileCard from "@/components/profile/ProfileCard"
import { Card } from "@/components/ui/card"
import { getSuggestions } from "@/server/users.server.actions"

interface ProfileSidebarProps {
  profileId?: number
}

export default async function ProfileSidebar({ profileId }: ProfileSidebarProps) {
  const common = await getTranslations("Common")
  const suggestions = await getSuggestions()

  if (!suggestions) return <p className="text-sm text-red-600">{common("suggestionsError")}</p>
  const users = suggestions.filter((el) => el.id !== profileId)
  if (users.length === 0) return null

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{common("suggestions")}</h2>
      <div className="mt-3 flex flex-col divide-y divide-gray-200 [&>a]:py-3 [&>a]:last:pb-0 [&>a>div]:rounded-none [&>a>div]:border-0 [&>a>div]:p-0 [&>a>div]:hover:bg-transparent [&>a:hover_h3]:text-[#0a66c2]">
        {users.map((el) => (
          <ProfileCard key={el.id} user={el} />
        ))}
      </div>
    </Card>
  )
}
