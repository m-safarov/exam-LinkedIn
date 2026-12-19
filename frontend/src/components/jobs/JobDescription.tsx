// OWNER: DEV 1 — Displays full job description text and requirements list.
import { CircleCheck } from "lucide-react"
import { useTranslations } from "next-intl"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDescriptionProps {
  job: Job
}

export default function JobDescription({ job }: JobDescriptionProps) {
  const t = useTranslations("Jobs")

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{t("about")}</h2>
      <p className="mt-3 max-w-[72ch] text-sm leading-6 whitespace-pre-line wrap-anywhere text-black/90">{job.description}</p>
      <h3 className="mt-6 text-base font-semibold wrap-break-word">{t("requirements")}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {job.requirements.map((el) => (
          <li key={el} className="flex gap-2 text-sm leading-6 wrap-anywhere text-black/90">
            <CircleCheck className="mt-1 size-4 shrink-0 text-[#0a66c2]" />
            {el}
          </li>
        ))}
      </ul>
    </Card>
  )
}
