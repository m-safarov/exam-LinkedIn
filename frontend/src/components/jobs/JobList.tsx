// OWNER: DEV 1 — Renders the list of JobCard items.
import JobCard from "@/components/jobs/JobCard"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobListProps {
  jobs: Job[]
}

export default function JobList({ jobs }: JobListProps) {
  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-0 ring-0">
      <ul className="divide-y divide-gray-200">
        {jobs.map((el) => (
          <li key={el.id}>
            <JobCard job={el} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
