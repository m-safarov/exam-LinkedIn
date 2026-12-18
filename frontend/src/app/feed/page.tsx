// OWNER: DEV 2 — Main posts feed page (/feed) stub.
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
    <section className="mx-auto flex w-full max-w-[940px] flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-center">
      <aside className="w-full max-w-2xl empty:hidden lg:w-[240px] lg:shrink-0">
        <ProfileCard user={user} />
      </aside>
      <div className="flex w-full min-w-0 max-w-2xl flex-col gap-4">
        <CreatePost />
        {!posts && <p className="p-4 text-sm text-red-600">Could not load posts</p>}
        {posts && posts.length === 0 && <p className="p-4 text-sm text-gray-500">Пост нест</p>}
        {posts && posts.length > 0 && (
          <div className="flex min-w-0 flex-col gap-4">
            {posts.map((el) => <PostCard key={el.id} post={el} />)}
          </div>
        )}
      </div>
    </section>
  )
}
