// OWNER: DEV 1 — Summary counters for accepted connections and pending requests.
import { Card } from "@/components/ui/card"

interface NetworkStatsProps {
  connectionsCount: number
  requestsCount: number
}

export default function NetworkStats({ connectionsCount, requestsCount }: NetworkStatsProps) {
  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0">
      <h2 className="text-base font-semibold text-black/90">Manage my network</h2>
      <div className="mt-3 flex flex-col gap-2 text-sm text-black/60">
        <p className="flex justify-between">
          Connections <span>{connectionsCount}</span>
        </p>
        <p className="flex justify-between">
          Requests <span>{requestsCount}</span>
        </p>
      </div>
    </Card>
  )
}
