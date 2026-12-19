// OWNER: DEV 1 — Job summary card linking to /jobs/[id].
import Link from "next/link"
import { useTranslations } from "next-intl"
import { Bookmark, Building2, ChevronRight } from "lucide-react"
import type { Job } from "@/types"

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  const t = useTranslations("Jobs")
  const common = useTranslations("Common")

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex items-center gap-3 p-4 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0a66c2] md:gap-4 md:px-6"
    >
      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-black/60">
        {job.logoUrl ? <img src={job.logoUrl} alt="" className="size-full object-cover" /> : <Building2 />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 wrap-anywhere">
          <h3 className="text-base font-semibold wrap-break-word text-[#0a66c2] group-hover:underline">{job.title}</h3>
          <p className="text-sm text-black/90">{job.company}</p>
          <p className="text-sm text-black/60">{job.location}</p>
        </div>
        <time dateTime={job.createdAt} className="shrink-0 text-xs text-black/60 sm:text-sm">
          {new Date(job.createdAt).toLocaleDateString(common("dateLocale"), { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
        </time>
      </div>
      {job.saved && <Bookmark aria-label={t("saved")} className="size-5 shrink-0 fill-current text-[#0a66c2]" />}
      <ChevronRight className="size-5 shrink-0 text-black/60 group-hover:text-[#0a66c2]" />
    </Link>
  )
}
