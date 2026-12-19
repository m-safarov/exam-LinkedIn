// OWNER: DEV 1 — Detailed job view header showing title, company, location, type, and applicant count.
import { Building2, MapPin, Users } from "lucide-react"
import { useTranslations } from "next-intl"
import { Badge } from "@/components/ui/badge"
import ApplyButton from "@/components/jobs/ApplyButton"
import SaveButton from "@/components/jobs/SaveButton"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDetailProps {
  job: Job
}

export default function JobDetail({ job }: JobDetailProps) {
  const t = useTranslations("Jobs")
  const types = useTranslations("JobTypes")

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-black/60">
          {job.logoUrl ? <img src={job.logoUrl} alt="" className="size-full object-cover" /> : <Building2 />}
        </div>
        <p className="min-w-0 text-base font-semibold wrap-anywhere text-black/90">{job.company}</p>
        <SaveButton job={job} />
      </div>
      <h1 className="mt-4 text-2xl font-semibold wrap-anywhere text-black/90">{job.title}</h1>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-black/60">
        <p className="flex min-w-0 items-center gap-1.5 wrap-anywhere">
          <MapPin className="size-4 shrink-0" />
          {job.location}
        </p>
        <p className="flex items-center gap-1.5">
          <Users className="size-4" />
          {t("applications", { count: job.applicationsCount ?? 0 })}
        </p>
        <Badge className="bg-blue-50 text-[#004182]">{types(job.type)}</Badge>
      </div>
      <ApplyButton job={job} />
    </Card>
  )
}
