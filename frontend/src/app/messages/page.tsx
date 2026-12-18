// OWNER: DEV 2 — Direct messaging and conversations page (/messages) stub.
import { MessagesSquare } from "lucide-react"
import { redirect } from "next/navigation"
import ConversationList from "@/components/messages/ConversationList"
import MessageList from "@/components/messages/MessageList"
import { Card } from "@/components/ui/card"
import { getMe } from "@/server/auth.server.actions"
import { getConversations, getMessages } from "@/server/messages.server.actions"

interface MessagesPageProps {
  searchParams: Promise<{ user?: string }>
}

export default async function MessagesPage({ searchParams }: MessagesPageProps) {
  const user = await getMe()
  if (!user) redirect("/login")

  const { user: userId } = await searchParams
  const chatUserId = userId ? Number(userId) : undefined
  const messages = chatUserId === undefined ? null : await getMessages(chatUserId)
  const conversations = await getConversations()
  const peer = conversations?.find((el) => el.user.id === chatUserId)?.user

  return (
    <section className="grid min-w-0 gap-4 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[344px_minmax(0,1fr)] lg:gap-5 md:items-start
      md:[&>div:only-child]:col-span-full md:[&>div:only-child]:mx-auto md:[&>div:only-child]:w-full
      md:[&>div:only-child]:max-w-[580px] md:[&>div:only-child>div]:h-auto">
      <div className={chatUserId === undefined ? "min-w-0" : "hidden min-w-0 md:block"}>
        <ConversationList conversations={conversations} selectedUserId={chatUserId} />
      </div>
      {chatUserId !== undefined && (
        <MessageList messages={messages} peer={peer} userId={chatUserId} />
      )}
      {chatUserId === undefined && conversations && conversations.length > 0 && (
        <div className="hidden md:block">
          <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824]
            ring-0 md:h-[clamp(460px,calc(100dvh_-_156px),780px)] lg:h-[clamp(460px,calc(100dvh_-_104px),780px)] relative items-center
            justify-center bg-[image:radial-gradient(ellipse_at_50%_45%,#e2f1ff,transparent_52%)] p-6
            before:pointer-events-none before:absolute before:inset-0
            before:bg-[image:repeating-linear-gradient(123deg,#ffffff60_0px,#ddebfb55_4px,#bdd2eb38_24px,#6f98c952_28px)]
            before:[mask-image:linear-gradient(140deg,black,transparent_25%,transparent_72%,black)]">
            <p className="flex flex-col items-center justify-center gap-4 px-4 py-10 text-center text-base font-medium text-[#526174]">
              <MessagesSquare className="size-[82px] p-5 shrink-0 rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200 text-[#0960aa]
                shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]
                motion-safe:transition-transform motion-safe:duration-[240ms]
                motion-safe:hover:transform-[perspective(600px)_rotateY(-9deg)_rotateX(6deg)]" />
              Select a conversation
            </p>
          </Card>
        </div>
      )}
    </section>
  )
}
