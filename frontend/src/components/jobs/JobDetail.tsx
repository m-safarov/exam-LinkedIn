// OWNER: DEV 1 — Detailed job view header showing title, company, location, type, and applicant count.
import { Building2, MapPin, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import ApplyButton from "@/components/jobs/ApplyButton"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobDetailProps {
  job: Job
}

export default function JobDetail({ job }: JobDetailProps) {
  return (
    <Card className="relative isolate gap-0 rounded-[20px] border border-[#dce2e8] bg-white p-5 text-[#10243e] shadow-[0_3px_14px_-8px_#15457030] ring-0
      sm:p-8
      before:absolute before:inset-0 before:-z-10
      before:bg-[image:repeating-linear-gradient(123deg,#ffffff_0px,#ebf5fb_4px,#dbeaf6_23px,#c5dbec_27px,#b2d2ed_28px)]
      before:[mask-image:radial-gradient(ellipse_45%_95%_at_100%_0%,#000c,transparent)]">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200
        text-[#0960aa]
        shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]">
        {job.logoUrl ? (
          <img src={job.logoUrl} alt="" className="size-full rounded-[15px] object-cover" />
        ) : (
          <Building2 />
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight wrap-anywhere md:text-3xl">{job.title}</h1>
      <p className="mt-1 text-lg font-medium wrap-anywhere text-slate-700">{job.company}</p>
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm wrap-anywhere text-slate-600">
        <MapPin className="size-4" /> {job.location} <Badge className="h-auto max-w-[100%] rounded-lg bg-[#e6f2fe] px-2.5 py-1 whitespace-normal wrap-anywhere text-[#085597]">{job.type}</Badge>
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Users className="size-4 shrink-0" /> Applications: {job.applicationsCount}</p>
      <ApplyButton job={job} />
    </Card>
  )
}
