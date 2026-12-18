// OWNER: DEV 1 — Jobs board listing page (/jobs?q=).
import { BriefcaseBusiness } from "lucide-react"
import { redirect } from "next/navigation"
import JobFilters from "@/components/jobs/JobFilters"
import JobList from "@/components/jobs/JobList"
import { getMe } from "@/server/auth.server.actions"
import { getJobs } from "@/server/jobs.server.actions"

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")

  const jobs = await getJobs(q ?? "")
  if (!jobs) return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Could not load jobs</p>

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <JobFilters key={q} q={q ?? ""} />
      {jobs.length === 0 && (
        <p className="mx-auto flex w-full max-w-[880px] flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-14 text-base
          font-medium text-slate-600">
          <BriefcaseBusiness className="size-9 text-[#396892]" />
          Вакансия нест
        </p>
      )}
      <JobList jobs={jobs} />
    </div>
  )
}
