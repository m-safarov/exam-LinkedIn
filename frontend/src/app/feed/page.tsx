// OWNER: DEV 2 — Main posts feed page (/feed) stub.
import { Bookmark, BriefcaseBusiness, Newspaper, Repeat2, Users } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import CreatePost from "@/components/feed/CreatePost"
import PostCard from "@/components/feed/PostCard"
import BackLink from "@/components/layout/BackLink"
import ProfileCard from "@/components/profile/ProfileCard"
import ProfileSidebar from "@/components/profile/ProfileSidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getMe } from "@/server/auth.server.actions"
import { getPosts } from "@/server/posts.server.actions"

interface FeedPageProps {
  searchParams: Promise<{ page?: string; saved?: string; reposts?: string }>
}

export default async function FeedPage({ searchParams }: FeedPageProps) {
  const { page, saved, reposts } = await searchParams
  const t = await getTranslations("Feed")
  const user = await getMe()
  if (!user) redirect("/login")

  // Репостҳо дар лента нестанд, онҳо дар «Репостҳои ман»: /feed?reposts=1
  const allPosts = (await getPosts())?.filter((el) => !el.repostId)
  let posts = allPosts
  let filter = ""
  if (saved) {
    posts = allPosts?.filter((el) => el.bookmarked)
    filter = "saved=1&"
  }
  if (reposts) {
    posts = allPosts?.filter((el) => el.reposted)
    filter = "reposts=1&"
  }
  // Дар як саҳифа 5 пост, «Бештар» боз 5-тои дигар мекушояд
  const pageNumber = Number(page) || 1
  const count = pageNumber * 5
  const ownPosts = allPosts?.filter((el) => el.authorId === user.id)
  let likes = 0
  let comments = 0
  for (const post of ownPosts ?? []) {
    likes += post.likes.length
    comments += post.commentsCount
  }

  return (
    <section className="mx-auto grid max-w-[680px] gap-4 lg:max-w-none lg:grid-cols-[220px_minmax(0,1fr)_280px] lg:items-start">
      <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-[77px]">
        <Card className="gap-0 rounded-lg border border-gray-300 p-0 ring-0">
          <img src={user.coverUrl || "/photos/studio-valley.webp"} alt="" className="hidden h-[76px] w-full object-cover lg:block" />
          <div className="[&>a>div]:border-0 [&>a>div]:hover:bg-transparent lg:[&>a>div]:flex-col lg:[&>a>div]:items-start lg:[&>a>div]:pt-0 lg:[&>a>div]:overflow-visible lg:[&_[data-slot=avatar]]:-mt-9 lg:[&_[data-slot=avatar]]:size-[72px] lg:[&_[data-slot=avatar]]:border-4 lg:[&_[data-slot=avatar]]:border-white">
            <ProfileCard user={user} details />
          </div>
          {ownPosts && (
            <Link href={`/profile/${user.id}#activity`} className="grid grid-cols-3 gap-2 border-t-[1px] border-gray-200 p-3 text-center text-xs hover:text-[#0a66c2]! lg:grid-cols-1 lg:p-4 lg:text-left lg:text-sm
              [&>p]:flex [&>p]:flex-col-reverse [&>p]:justify-between lg:[&>p]:flex-row [&_strong]:text-sm [&_strong]:text-[#0a66c2]">
              <h2 className="mb-1 hidden text-base font-semibold text-black/90 lg:block">{t("myActivity")}</h2>
              <p>{t("posts")} <strong>{ownPosts.length}</strong></p>
              <p><span className="lg:hidden">{t("likes")}</span><span className="hidden lg:inline">{t("likesReceived")}</span> <strong>{likes}</strong></p>
              <p><span className="lg:hidden">{t("comments")}</span><span className="hidden lg:inline">{t("commentsReceived")}</span> <strong>{comments}</strong></p>
            </Link>
          )}
          <div className={`${ownPosts ? "hidden border-t-[1px]" : "grid"} gap-1 border-gray-200 p-2 font-semibold lg:grid [&>a]:flex [&>a]:items-center [&>a]:gap-2 [&>a]:rounded-lg [&>a]:p-2 [&>a:hover]:bg-blue-50 [&_svg]:size-4`}>
            <Link href="/network?from=feed"><Users /> {t("myNetwork")}</Link>
            <Link href="/jobs?from=feed"><BriefcaseBusiness /> {t("findJobs")}</Link>
          </div>
          <div className="grid gap-1 border-t-[1px] border-gray-200 p-2 font-semibold [&>a]:flex [&>a]:items-center [&>a]:gap-2 [&>a]:rounded-lg [&>a]:p-2 [&>a:hover]:bg-blue-50 [&>a[aria-current]]:text-[#0a66c2]! [&_svg]:size-4">
            <Link href="/feed?saved=1" aria-current={saved ? "page" : undefined} className="aria-[current=page]:bg-blue-50"><Bookmark /> {t("savedPosts")}</Link>
            <Link href="/feed?reposts=1" aria-current={reposts ? "page" : undefined} className="aria-[current=page]:bg-blue-50"><Repeat2 /> {t("myReposts")}</Link>
          </div>
        </Card>
      </aside>
      <div className="flex min-w-0 flex-col gap-4 lg:flex-1">
        <CreatePost />
        {filter && <BackLink />}
        {filter && <h1 className="text-xl font-semibold text-black/90">{reposts ? t("myReposts") : t("savedPosts")}</h1>}
        {!posts && <p className="text-sm text-red-600">{t("loadError")}</p>}
        {posts && posts.length === 0 && (
          <Card className="items-center text-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
            <Newspaper className="size-9 text-black/60" />
            <p className="p-4 text-sm text-gray-500">{t("empty")}</p>
          </Card>
        )}
        {posts && posts.length > 0 && (
          <div className="flex min-w-0 flex-col gap-4">
            {posts.slice(0, count).map((el) => <PostCard key={el.id} post={el} />)}
            {posts.length > count && (
              <Button asChild variant="outline" className="h-10 self-center rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50">
                <Link href={`/feed?${filter}page=${pageNumber + 1}`} scroll={false}>{t("more")}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
      <aside className="min-w-0 empty:hidden">
        <ProfileSidebar />
      </aside>
    </section>
  )
}
