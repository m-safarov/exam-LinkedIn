// OWNER: DEV 1 — Profile activity card: latest posts and reposts of the user in tabs.
import { Repeat2 } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Post, User } from "@/types"

interface ProfileActivityProps {
  posts: Post[] | null
  profile: User
  isOwner: boolean
  tab: string
}

export default function ProfileActivity({ posts, profile, isOwner, tab }: ProfileActivityProps) {
  const t = useTranslations("Profile")
  // Саҳифаи лента, ки пост дар он меистад (5 пост дар як саҳифа)
  const feedPosts = posts
    ?.filter((el) => !el.repostId)
    .map((el, index) => ({ ...el, page: Math.ceil((index + 1) / 5) }))
  const ownPosts = feedPosts?.filter((el) => el.authorId === profile.id) ?? []
  // Репостҳои ин одам: пости аслӣ нишон дода мешавад
  const repostIds = posts?.filter((el) => el.repostId && el.authorId === profile.id).map((el) => el.repostId)
  const reposts = feedPosts?.filter((el) => repostIds?.includes(el.id)) ?? []

  return (
    <Card id="activity" className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 [scroll-margin-top:120px] md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold text-black/90">{t("activity")}</h2>
        {isOwner && (
          <Button asChild variant="outline" className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50">
            <Link href="/feed">{t("startPost")}</Link>
          </Button>
        )}
      </div>
      {!feedPosts && <p className="mt-2 text-sm text-red-600">{t("postsError")}</p>}
      {feedPosts && (
        <Tabs key={tab} defaultValue={tab} className="mt-3 gap-0">
          <TabsList variant="line" className="h-10! gap-4">
            <TabsTrigger value="posts" className="px-1 font-semibold data-active:text-[#0a66c2]">{t("posts")}</TabsTrigger>
            <TabsTrigger value="reposts" className="px-1 font-semibold data-active:text-[#0a66c2]"><Repeat2 /> {t("reposts")}</TabsTrigger>
          </TabsList>
          <TabsContent value="posts">
            {ownPosts.length === 0 && <p className="mt-4 text-sm text-black/60">{isOwner ? t("ownNoPosts") : t("noPosts", { name: profile.firstName })}</p>}
            <ActivityList posts={ownPosts.slice(0, 3)} />
          </TabsContent>
          <TabsContent value="reposts">
            {reposts.length === 0 && <p className="mt-4 text-sm text-black/60">{t("noReposts")}</p>}
            <ActivityList posts={reposts} showAuthor />
          </TabsContent>
        </Tabs>
      )}
    </Card>
  )
}

interface ActivityPost extends Post {
  page: number
}

interface ActivityListProps {
  posts: ActivityPost[]
  showAuthor?: boolean
}

function ActivityList({ posts, showAuthor }: ActivityListProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")

  return (
    <ul className="divide-y divide-gray-200">
      {posts.map((el) => (
        <li key={el.id} className="flex gap-3 py-4 last:pb-0">
          <Link href={`/feed?page=${el.page}#post-${el.id}`} className="flex w-full min-w-0 items-center gap-3 hover:text-[#0a66c2]!">
            {el.imageUrl && <img src={el.imageUrl} alt="" className="size-16 shrink-0 rounded-lg object-cover" />}
            <div className="min-w-0">
              {showAuthor && el.author && <p className="text-sm font-semibold wrap-anywhere">{el.author.firstName} {el.author.lastName}</p>}
              <p className="line-clamp-2 text-sm leading-6 wrap-anywhere">{el.text}</p>
              <p className="mt-1 text-xs text-black/60">
                {new Date(el.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                {el.likes.length > 0 && ` · ${t("likes", { count: el.likes.length })}`}
                {el.commentsCount > 0 && ` · ${t("comments", { count: el.commentsCount })}`}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
