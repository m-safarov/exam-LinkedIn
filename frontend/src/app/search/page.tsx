// OWNER: DEV 1 — People search results page (/search?q=).
import { SearchX } from "lucide-react"
import { redirect } from "next/navigation"
import SearchResults from "@/components/search/SearchResults"
import { getMe } from "@/server/auth.server.actions"
import { searchUsers } from "@/server/users.server.actions"

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")
  if (!q) return null

  const users = await searchUsers(q)
  if (!users) return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load people</p>
  if (users.length === 0) return (
    <p className="mx-auto flex w-full max-w-[880px] flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-14 text-base
      font-medium text-slate-600">
      <SearchX className="size-9 text-[#396892]" />
      Ҳеҷ кас ёфт нашуд
    </p>
  )

  return <SearchResults key={q} users={users} />
}
