// OWNER: DEV 1 — Renders the list of JobCard items.
import JobCard from "@/components/jobs/JobCard"
import type { Job } from "@/types"

interface JobListProps {
  jobs: Job[]
}

export default function JobList({ jobs }: JobListProps) {
  return (
    <div className="grid min-w-0 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {jobs.map((el) => (
        <JobCard key={el.id} job={el} />
      ))}
    </div>
  )
}
