// OWNER: DEV 1 — Summary counters for accepted connections and pending requests.
import { Users, Mail } from "lucide-react"
import { useTranslations } from "next-intl"
import { Card } from "@/components/ui/card"

interface NetworkStatsProps {
  connectionsCount: number
  requestsCount: number
}

export default function NetworkStats({ connectionsCount, requestsCount }: NetworkStatsProps) {
  const t = useTranslations("Network")

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{t("manage")}</h2>
      <div className="mt-2 flex flex-col divide-y divide-gray-200 text-sm text-black/90">
        <p className="flex items-center gap-3 py-3 last:pb-0">
          <Users className="size-5 text-black/60" /> {t("connections")} <span className="ml-auto text-base font-semibold text-[#0a66c2]">{connectionsCount}</span>
        </p>
        <p className="flex items-center gap-3 py-3 last:pb-0">
          <Mail className="size-5 text-black/60" /> {t("requests")} <span className="ml-auto text-base font-semibold text-[#0a66c2]">{requestsCount}</span>
        </p>
      </div>
    </Card>
  )
}
