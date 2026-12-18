// OWNER: DEV 2 — Main posts feed page (/feed) stub.
import { Newspaper } from "lucide-react"
import { redirect } from "next/navigation"
import CreatePost from "@/components/feed/CreatePost"
import PostCard from "@/components/feed/PostCard"
import ProfileCard from "@/components/profile/ProfileCard"
import { getMe } from "@/server/auth.server.actions"
import { getPosts } from "@/server/posts.server.actions"

export default async function FeedPage() {
  const user = await getMe()
  if (!user) redirect("/login")

  const posts = await getPosts()

  return (
    <section className="mx-auto flex w-full max-w-[1008px] flex-col items-center gap-4 lg:flex-row lg:gap-6 lg:items-start lg:justify-center">
      <aside className="w-full min-w-0 max-w-[688px] empty:hidden lg:w-[272px] lg:shrink-0
        [&>a]:block [&>a]:rounded-2xl [&>a]:focus-visible:ring-2 [&>a]:focus-visible:ring-blue-600
        [&>a>div]:rounded-2xl [&>a>div]:border-[#dce2e8] [&>a>div]:bg-white
        [&>a>div]:shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
        lg:[&>a>div]:flex-col
        lg:[&>a>div]:bg-[image:radial-gradient(ellipse_90%_200%_at_5%_-70%,#b2d8fa_51%,#e4f6ff_54%,transparent_55%),linear-gradient(128deg,#3671ab,#84b7db_54%,#c0e2fb)]
        lg:[&>a>div]:bg-[size:100%_76px] lg:[&>a>div]:bg-no-repeat lg:[&>a>div]:pt-9 lg:[&>a>div]:pb-6 lg:[&>a>div]:text-center
        [&_h3]:text-base [&_h3]:whitespace-normal [&_h3]:wrap-anywhere [&_h3]:text-[#10243e] hover:[&_h3]:text-[#0a66c2]
        [&_p]:mt-1 [&_p]:text-[#526174] [&_p]:line-clamp-2 [&_p]:whitespace-normal [&_p]:wrap-anywhere
        lg:[&_[data-slot=avatar]]:size-20 lg:[&_[data-slot=avatar]]:border-4 lg:[&_[data-slot=avatar]]:border-white
        lg:[&_[data-slot=avatar-fallback]]:text-2xl
        [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020]
        [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
        motion-safe:[&_[data-slot=avatar]]:transition-transform motion-safe:hover:[&_[data-slot=avatar]]:scale-[1.035]
        motion-safe:transition-transform motion-safe:duration-200 motion-safe:lg:hover:-translate-y-[2px]
        motion-safe:lg:hover:transform-[perspective(1000px)_rotateX(1.5deg)_rotateY(-1deg)]">
        <ProfileCard user={user} />
      </aside>
      <div className="flex w-full min-w-0 max-w-[688px] flex-col gap-4">
        <CreatePost />
        {!posts && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load posts</p>}
        {posts && posts.length === 0 && (
          <p className="rounded-2xl border border-[#dce2e8] bg-white shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
            flex flex-col items-center justify-center gap-4 px-4 py-10 text-center text-[15px] font-medium text-[#526174]">
            <Newspaper className="size-12 p-2.5 shrink-0 rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200 text-[#0960aa]
              shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]" />
            Пост нест
          </p>
        )}
        {posts && posts.length > 0 && (
          <div className="flex min-w-0 flex-col gap-4">
            {posts.map((el) => <PostCard key={el.id} post={el} />)}
          </div>
        )}
      </div>
    </section>
  )
}
