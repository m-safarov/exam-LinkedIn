// OWNER: DEV 1 — Profile sidebar showing suggested people you may know.
import ProfileCard from "@/components/profile/ProfileCard"
import { Card } from "@/components/ui/card"
import { getSuggestions } from "@/server/users.server.actions"

export default async function ProfileSidebar() {
  const users = await getSuggestions()

  if (!users) return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load suggestions</p>
  if (users.length === 0) return null

  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0">
      <h2 className="text-lg font-semibold tracking-tight text-[#10243e]">People you may know</h2>
      <div className="mt-3 flex flex-col divide-y divide-slate-100 [&>a]:py-3 [&>a]:last:pb-0 [&>a]:focus-visible:ring-2 [&>a]:focus-visible:ring-blue-600
        [&>a>div]:rounded-none [&>a>div]:border-0 [&>a>div]:p-0 [&>a>div]:hover:bg-transparent [&>a:hover_h3]:text-[#0a66c2]
        [&_h3]:whitespace-normal [&_h3]:wrap-anywhere [&_p]:mt-0.5 [&_p]:line-clamp-2 [&_p]:whitespace-normal [&_p]:wrap-anywhere
        [&_p]:text-[#526174]
        [&>a:nth-child(2n)_[data-slot=avatar-fallback]]:bg-[#236963] [&>a:nth-child(3n)_[data-slot=avatar-fallback]]:bg-[#5f5888]
        motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:[&>a:hover_[data-slot=avatar]]:scale-[1.035]">
        {users.map((el) => (
          <ProfileCard key={el.id} user={el} />
        ))}
      </div>
    </Card>
  )
}
