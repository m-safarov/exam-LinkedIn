// OWNER: DEV 1 — Network connections and requests page (/network).
import { redirect } from "next/navigation"
import ConnectionsList from "@/components/network/ConnectionsList"
import NetworkStats from "@/components/network/NetworkStats"
import RequestsList from "@/components/network/RequestsList"
import SuggestionsGrid from "@/components/network/SuggestionsGrid"
import { getMe } from "@/server/auth.server.actions"
import { getConnections, getRequests } from "@/server/connections.server.actions"
import { getSuggestions } from "@/server/users.server.actions"

export default async function NetworkPage() {
  const user = await getMe()
  if (!user) redirect("/login")

  const connections = await getConnections()
  const requests = await getRequests()
  const suggestions = await getSuggestions()
  if (!connections || !requests || !suggestions) {
    return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load network</p>
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_304px] lg:gap-6 lg:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        <RequestsList requests={requests} />
        <SuggestionsGrid users={suggestions} />
        <ConnectionsList connections={connections} />
      </div>
      <NetworkStats connectionsCount={connections.length} requestsCount={requests.length} />
    </div>
  )
}
