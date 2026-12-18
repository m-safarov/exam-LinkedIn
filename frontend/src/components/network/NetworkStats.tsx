// OWNER: DEV 1 — Summary counters for accepted connections and pending requests.
import { Users, Mail } from "lucide-react"
import { Card } from "@/components/ui/card"

interface NetworkStatsProps {
  connectionsCount: number
  requestsCount: number
}

export default function NetworkStats({ connectionsCount, requestsCount }: NetworkStatsProps) {
  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-linear-to-br from-white to-[#f1f7fc] p-5 text-slate-900
      shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0 md:p-5">
      <h2 className="text-lg font-semibold tracking-tight text-[#10243e]">Manage my network</h2>
      <div className="mt-3 flex flex-col divide-y divide-slate-200 text-sm text-slate-700">
        <p className="flex items-center gap-3 py-3 last:pb-0">
          <Users className="size-5 text-[#46749d]" /> Connections <span className="ml-auto text-2xl font-semibold tracking-tight text-[#085ba9]">{connectionsCount}</span>
        </p>
        <p className="flex items-center gap-3 py-3 last:pb-0">
          <Mail className="size-5 text-[#46749d]" /> Requests <span className="ml-auto text-2xl font-semibold tracking-tight text-[#085ba9]">{requestsCount}</span>
        </p>
      </div>
    </Card>
  )
}
