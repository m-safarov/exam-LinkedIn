// OWNER: DEV 1 — Job summary card linking to /jobs/[id].
import Link from "next/link"
import { ChevronRight, CalendarDays, MapPin, Building2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Job } from "@/types"

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link className="group block min-w-0 rounded-2xl focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2" href={`/jobs/${job.id}`}>
      <Card className="h-full flex-row items-start gap-3 rounded-2xl border border-[#dce2e8] bg-white p-4 shadow-[0_1px_3px_#142d450c] ring-0 sm:gap-4 sm:p-5
        lg:grid lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-5 lg:p-6
        transition-[border-color,box-shadow,translate] duration-200 ease-out group-hover:border-[#aac6df]
        group-hover:shadow-[0_3px_5px_#132e4709,0_10px_20px_-10px_#1347752e] motion-safe:group-hover:-translate-y-[2px]
        motion-reduce:transition-none">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200
          text-[#0960aa] group-even:via-teal-50 group-even:to-teal-100 group-even:text-[#13706d]
          shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]
          motion-safe:transition-transform motion-safe:duration-200
          motion-safe:group-hover:transform-[perspective(450px)_rotateY(-8deg)_rotateX(6deg)]">
          {job.logoUrl ? (
            <img src={job.logoUrl} alt="" className="size-full rounded-[15px] object-cover" />
          ) : (
            <Building2 />
          )}
        </div>
        <div className="min-w-0 flex-1 text-sm wrap-anywhere text-slate-600 lg:col-span-2 lg:row-start-2">
          <h3 className="text-[17px] leading-6 font-semibold tracking-tight text-[#10243e] transition-colors group-hover:text-[#0a66c2]
            motion-reduce:transition-none">{job.title}</h3>
          <p className="mt-1 text-[15px] text-slate-700">{job.company}</p>
          <p className="mt-3 flex items-center gap-1.5 text-[13px] sm:mr-4 sm:inline-flex sm:max-w-[calc(100%_-_16px)]">
            <MapPin className="size-4 shrink-0" />
            {job.location}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[13px] sm:max-w-[100%] sm:inline-flex">
            <CalendarDays className="size-4 shrink-0" />
            {new Date(job.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
          </p>
        </div>
        <ChevronRight className="mt-1 size-5 shrink-0 text-slate-500 lg:col-start-2 lg:row-start-1 transition duration-150 group-hover:text-[#0a66c2] motion-safe:group-hover:translate-x-[3px]
          motion-reduce:transition-none" />
      </Card>
    </Link>
  )
}
