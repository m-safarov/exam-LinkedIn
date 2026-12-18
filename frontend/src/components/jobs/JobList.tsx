// OWNER: DEV 1 — Renders the list of JobCard items.
import JobCard from "@/components/jobs/JobCard"
import type { Job } from "@/types"

interface JobListProps {
  jobs: Job[]
}

export default function JobList({ jobs }: JobListProps) {
  return (
    <div className="flex flex-col gap-2">
      {jobs.map((el) => (
        <JobCard key={el.id} job={el} />
      ))}
    </div>
  )
}
