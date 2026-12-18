// OWNER: DEV 1 — Jobs board listing page (/jobs?q=).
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
  if (!jobs) return <p className="p-4 text-sm text-red-600">Could not load jobs</p>

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <JobFilters key={q} q={q ?? ""} />
      {jobs.length === 0 && <p className="p-4 text-sm text-gray-500">Вакансия нест</p>}
      <JobList jobs={jobs} />
    </div>
  )
}
