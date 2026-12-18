// OWNER: DEV 1 — Displays full job description text and requirements list.
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDescriptionProps {
  job: Job
}

export default function JobDescription({ job }: JobDescriptionProps) {
  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">About the job</h2>
      <p className="mt-3 text-sm whitespace-pre-line wrap-break-word text-black/90">{job.description}</p>
      <h3 className="mt-4 text-base font-semibold">Requirements</h3>
      <ul className="mt-2 list-inside list-disc text-sm text-black/90">
        {job.requirements.map((el) => (
          <li key={el}>{el}</li>
        ))}
      </ul>
    </Card>
  )
}
