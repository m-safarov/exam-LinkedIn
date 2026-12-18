// OWNER: DEV 1 — Detailed job view header showing title, company, location, type, and applicant count.
import ApplyButton from "@/components/jobs/ApplyButton"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDetailProps {
  job: Job
}

export default function JobDetail({ job }: JobDetailProps) {
  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h1 className="text-2xl font-semibold wrap-break-word text-black/90">{job.title}</h1>
      <p className="mt-2 text-sm text-black/90">{job.company}</p>
      <p className="text-sm text-black/60">
        {job.location} · {job.type}
      </p>
      <p className="text-sm text-black/60">Applications: {job.applicationsCount}</p>
      <ApplyButton job={job} />
    </Card>
  )
}
