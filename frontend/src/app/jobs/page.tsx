// OWNER: DEV 1 — Jobs board listing page (/jobs?q=).
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import JobFilters from "@/components/jobs/JobFilters"
import JobList from "@/components/jobs/JobList"
import { getMe } from "@/server/auth.server.actions"
import { getJobs } from "@/server/jobs.server.actions"

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")

  const jobs = await getJobs(q ?? "")
  if (!jobs) return <p role="alert" className="p-4 text-sm text-red-600">Could not load jobs</p>

  return (
    <div className="mx-auto flex max-w-[880px] min-w-0 flex-col gap-4">
      <JobFilters q={q ?? ""} />
      {jobs.length === 0 && (
        <Card className="items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <img src="/photos/studio-portfolio.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
          <p className="p-4 text-sm text-gray-500">Вакансия нест</p>
        </Card>
      )}
      {jobs.length > 0 && <JobList jobs={jobs} />}
    </div>
  )
}
