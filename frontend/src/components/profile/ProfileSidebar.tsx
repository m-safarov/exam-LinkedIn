// OWNER: DEV 1 — Profile sidebar showing suggested people you may know.
import ProfileCard from "@/components/profile/ProfileCard"
import { Card } from "@/components/ui/card"
import { getSuggestions } from "@/server/users.server.actions"

export default async function ProfileSidebar() {
  const users = await getSuggestions()

  if (!users) return <p className="text-sm text-red-600">Could not load suggestions</p>
  if (users.length === 0) return null

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0">
      <h2 className="text-base font-semibold text-black/90">People you may know</h2>
      <div className="mt-3 flex flex-col gap-2">
        {users.map((el) => (
          <ProfileCard key={el.id} user={el} />
        ))}
      </div>
    </Card>
  )
}
