// OWNER: DEV 1 — Job summary card linking to /jobs/[id].
import Link from "next/link"
import { Building2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link href={`/jobs/${job.id}`}>
      <Card className="flex-row items-center gap-3 rounded-lg border border-gray-300 p-4 ring-0 hover:bg-gray-50">
        <div className="flex size-[48px] shrink-0 items-center justify-center bg-gray-100 text-gray-500">
          <Building2 />
        </div>
        <div className="min-w-0 text-sm text-black/60">
          <h3 className="text-base font-semibold wrap-break-word text-[#0a66c2]">{job.title}</h3>
          <p className="text-black/90">{job.company}</p>
          <p>{job.location}</p>
          <p>
            {new Date(job.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
          </p>
        </div>
      </Card>
    </Link>
  )
}
