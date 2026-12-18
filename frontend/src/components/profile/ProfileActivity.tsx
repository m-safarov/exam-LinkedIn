// OWNER: DEV 1 — Profile activity card with the latest posts of the user.
import { useTranslations } from "next-intl"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Post, User } from "@/types"

interface ProfileActivityProps {
  posts: Post[] | null
  profile: User
  isOwner: boolean
}

export default function ProfileActivity({ posts, profile, isOwner }: ProfileActivityProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  // Саҳифаи лента, ки пост дар он меистад (5 пост дар як саҳифа)
  const activity = posts
    ?.map((el, index) => ({ ...el, page: Math.ceil((index + 1) / 5) }))
    .filter((el) => el.authorId === profile.id)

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
      {!activity && <p className="mt-2 text-sm text-red-600">{t("postsError")}</p>}
      {activity && activity.length === 0 && (
        <p className="mt-2 text-sm text-black/60">
          {isOwner ? t("ownNoPosts") : t("noPosts", { name: profile.firstName })}
        </p>
      )}
      {activity && activity.length > 0 && (
        <ul className="divide-y divide-gray-200">
          {activity.slice(0, 3).map((el) => (
            <li key={el.id} className="flex gap-3 py-4 last:pb-0">
              <Link href={`/feed?page=${el.page}#post-${el.id}`} className="flex w-full min-w-0 items-center gap-3 hover:text-[#0a66c2]!">
                {(el.repost ?? el).imageUrl && <img src={(el.repost ?? el).imageUrl} alt="" className="size-16 shrink-0 rounded-lg object-cover" />}
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm leading-6 wrap-anywhere">{(el.repost ?? el).text}</p>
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
      )}
    </Card>
  )
}
