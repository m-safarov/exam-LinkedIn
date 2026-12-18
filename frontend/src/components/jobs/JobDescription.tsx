// OWNER: DEV 1 — Displays full job description text and requirements list.
import { CircleCheck } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDescriptionProps {
  job: Job
}

export default function JobDescription({ job }: JobDescriptionProps) {
  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      sm:p-8">
      <h2 className="text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">About the job</h2>
      <p className="mt-3 max-w-[70ch] text-base leading-7 whitespace-pre-line wrap-anywhere text-slate-700">{job.description}</p>
      <h3 className="mt-6 border-t-[1px] border-slate-200 pt-5 text-lg font-semibold text-[#10243e]">Requirements</h3>
      <ul className="mt-3 flex flex-col gap-3 text-base text-slate-700">
        {job.requirements.map((el) => (
          <li key={el} className="flex gap-3 wrap-anywhere">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-teal-700" />
            {el}
          </li>
        ))}
      </ul>
    </Card>
  )
}
