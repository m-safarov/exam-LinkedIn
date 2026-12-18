// OWNER: DEV 1 — People search results page (/search?q=).
import { redirect } from "next/navigation"
import SearchResults from "@/components/search/SearchResults"
import { getMe } from "@/server/auth.server.actions"
import { searchUsers } from "@/server/users.server.actions"

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")

  const users = await searchUsers(q ?? "")
  if (!users) return <p className="p-4 text-sm text-red-600">Could not load people</p>
  if (users.length === 0) return <p className="p-4 text-sm text-gray-500">Ҳеҷ кас ёфт нашуд</p>

  return <SearchResults key={q} users={users} />
}
