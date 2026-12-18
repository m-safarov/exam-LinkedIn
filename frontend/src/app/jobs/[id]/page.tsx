// OWNER: DEV 1 — Single job detail and apply page (/jobs/[id]).
import { redirect } from "next/navigation"
import JobDescription from "@/components/jobs/JobDescription"
import JobDetail from "@/components/jobs/JobDetail"
import { getMe } from "@/server/auth.server.actions"
import { getJobById } from "@/server/jobs.server.actions"

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getMe()
  if (!user) redirect("/login")

  const job = await getJobById(Number(id))
  if (!job) return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">Job not found</p>

  return (
    <div className="mx-auto flex max-w-[860px] min-w-0 flex-col gap-4">
      <JobDetail job={job} />
      <JobDescription job={job} />
    </div>
  )
}
