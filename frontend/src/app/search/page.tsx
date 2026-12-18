// OWNER: DEV 1 — People search results page (/search?q=).
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import PostCard from "@/components/feed/PostCard"
import { Card } from "@/components/ui/card"
import SearchResults from "@/components/search/SearchResults"
import { getMe } from "@/server/auth.server.actions"
import { getPosts } from "@/server/posts.server.actions"
import { searchUsers } from "@/server/users.server.actions"

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const t = await getTranslations("Search")
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")
  if (!q) return (
    <Card className="mx-auto max-w-[880px] items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <img src="/photos/studio-explore.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
      <p className="p-4 text-sm text-gray-500">{t("start")}</p>
    </Card>
  )

  const users = await searchUsers(q)
  const posts = await getPosts()
  if (!users || !posts) return <p role="alert" className="p-4 text-sm text-red-600">{t("loadError")}</p>

  const foundPosts = posts.filter((el) => el.text.toLowerCase().includes(q.trim().toLowerCase()))
  if (users.length === 0 && foundPosts.length === 0) return (
    <Card className="mx-auto max-w-[880px] items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <img src="/photos/studio-explore.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
      <p className="p-4 text-sm text-gray-500">{t("empty")}</p>
    </Card>
  )

  return (
    <div className="mx-auto flex max-w-[880px] min-w-0 flex-col gap-4">
      {users.length > 0 && <SearchResults key={q} users={users} />}
      {foundPosts.length > 0 && <h2 className="text-xl font-semibold text-black/90">{t("posts")}</h2>}
      {foundPosts.map((el) => (
        <PostCard key={el.id} post={el} />
      ))}
    </div>
  )
}
