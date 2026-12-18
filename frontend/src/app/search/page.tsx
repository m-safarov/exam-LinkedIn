// OWNER: DEV 1 — People search results page (/search?q=).
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import SearchResults from "@/components/search/SearchResults"
import { getMe } from "@/server/auth.server.actions"
import { searchUsers } from "@/server/users.server.actions"

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")
  if (!q) return (
    <Card className="mx-auto max-w-[880px] items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <img src="/photos/studio-explore.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
      <p className="p-4 text-sm text-gray-500">Search people</p>
    </Card>
  )

  const users = await searchUsers(q)
  if (!users) return <p role="alert" className="p-4 text-sm text-red-600">Could not load people</p>
  if (users.length === 0) return (
    <Card className="mx-auto max-w-[880px] items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <img src="/photos/studio-explore.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
      <p className="p-4 text-sm text-gray-500">Ҳеҷ кас ёфт нашуд</p>
    </Card>
  )

  return <SearchResults key={q} users={users} />
}
