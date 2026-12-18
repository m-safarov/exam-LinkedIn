// OWNER: DEV 1 — Single job detail and apply page (/jobs/[id]).
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import JobDescription from "@/components/jobs/JobDescription"
import JobDetail from "@/components/jobs/JobDetail"
import { getMe } from "@/server/auth.server.actions"
import { getJobById } from "@/server/jobs.server.actions"

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const t = await getTranslations("Jobs")
  const { id } = await params
  const user = await getMe()
  if (!user) redirect("/login")

  const job = await getJobById(Number(id))
  if (!job) return <p role="alert" className="p-4 text-sm text-red-600">{t("notFound")}</p>

  return (
    <div className="mx-auto flex max-w-[880px] min-w-0 flex-col gap-4">
      <JobDetail job={job} />
      <JobDescription job={job} />
    </div>
  )
}
