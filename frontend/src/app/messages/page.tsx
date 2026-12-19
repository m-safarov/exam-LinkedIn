// OWNER: DEV 2 — Direct messaging and conversations page (/messages) stub.
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import ConversationList from "@/components/messages/ConversationList"
import MessageList from "@/components/messages/MessageList"
import { Card } from "@/components/ui/card"
import { getMe } from "@/server/auth.server.actions"
import { getConversations, getMessages } from "@/server/messages.server.actions"
import { getUserById } from "@/server/users.server.actions"

interface MessagesPageProps {
  searchParams: Promise<{ user?: string }>
}

export default async function MessagesPage({ searchParams }: MessagesPageProps) {
  const t = await getTranslations("Messages")
  const user = await getMe()
  if (!user) redirect("/login")

  const { user: userId } = await searchParams
  const chatUserId = userId ? Number(userId) : undefined
  const messages = chatUserId === undefined ? null : await getMessages(chatUserId)
  const conversations = await getConversations()
  const profile = chatUserId === undefined ? null : await getUserById(chatUserId)

  return (
    <section aria-labelledby="messaging-title" className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 md:gap-6">
      <div className={chatUserId === undefined ? "block" : "sr-only md:not-sr-only"}>
        <div className="rounded-3xl bg-linear-to-br from-[#302342] to-[#593e6e] p-5 text-white md:px-8 md:py-6">
          <h1 id="messaging-title" className="font-serif text-4xl leading-none md:text-5xl">{t("title")}</h1>
        </div>
      </div>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-5">
        <div className={chatUserId === undefined ? "min-w-0" : "hidden min-w-0 md:block"}>
          <ConversationList conversations={conversations} selectedUserId={chatUserId} />
        </div>
        {chatUserId !== undefined && (
          <MessageList messages={messages} peer={profile ?? undefined} userId={chatUserId} />
        )}
        {chatUserId === undefined && conversations && conversations.length > 0 && (
          <Card className="hidden min-h-[328px] items-center justify-center gap-0 rounded-2xl border border-[#e5dce8] p-4 ring-0 md:flex md:p-6 dark:border-[#544760]">
            <img src="/photos/studio-letters.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
            <p className="p-4 text-sm text-gray-500">{t("select")}</p>
          </Card>
        )}
      </div>
    </section>
  )
}
