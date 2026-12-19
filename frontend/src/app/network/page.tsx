// OWNER: DEV 1 — Network connections and requests page (/network).
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import BackLink from "@/components/layout/BackLink"
import ProfileCard from "@/components/profile/ProfileCard"
import { Card } from "@/components/ui/card"
import ConnectionsList from "@/components/network/ConnectionsList"
import NetworkStats from "@/components/network/NetworkStats"
import RequestsList from "@/components/network/RequestsList"
import SuggestionsGrid from "@/components/network/SuggestionsGrid"
import { getMe } from "@/server/auth.server.actions"
import { getConnections, getRequests } from "@/server/connections.server.actions"
import { getSuggestions } from "@/server/users.server.actions"

interface NetworkPageProps {
  searchParams: Promise<{ from?: string }>
}

export default async function NetworkPage({ searchParams }: NetworkPageProps) {
  const { from } = await searchParams
  const t = await getTranslations("Network")
  const links = await getTranslations("Links")
  const user = await getMe()
  if (!user) redirect("/login")

  const connections = await getConnections()
  const requests = await getRequests()
  const suggestions = await getSuggestions()
  if (!connections || !requests || !suggestions) {
    return <p className="p-4 text-sm text-red-600">{t("loadError")}</p>
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        {from && <BackLink />}
        <RequestsList requests={requests} />
        <SuggestionsGrid users={suggestions} />
        <ConnectionsList connections={connections} />
      </div>
      <aside className="grid min-w-0 gap-4">
        <NetworkStats connectionsCount={connections.length} requestsCount={requests.length} />
        <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <h2 className="text-xl font-semibold text-black/90 mb-4">{t("myProfile")}</h2>
          <div className="min-w-0 [&>a>div]:border-0 [&>a>div]:p-0">
            <ProfileCard user={user} details />
          </div>
          {user.about && <p className="my-3 line-clamp-3 text-sm leading-5 wrap-anywhere text-black/60">{user.about}</p>}
          {!user.about && <p className="my-3 text-sm leading-5 text-black/60">{t("addIntro")}</p>}
          <Link href={`/profile/${user.id}`} className="flex items-center gap-2 text-sm font-semibold text-[#0a66c2]! hover:underline">
            {t("viewProfile")} <ArrowRight className="size-4" />
          </Link>
        </Card>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-600 [&>a:hover]:underline">
          <a href="https://about.linkedin.com">{links("About")}</a>
          <a href="https://www.linkedin.com/help/linkedin">{links("Help Center")}</a>
          <a href="https://www.linkedin.com/legal/privacy-policy">{links("Privacy")}</a>
          <a href="https://www.linkedin.com/legal/user-agreement">{links("Terms")}</a>
        </div>
      </aside>
    </div>
  )
}
