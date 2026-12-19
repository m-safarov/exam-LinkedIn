// OWNER: DEV 1 — Jobs board listing page (/jobs?q=&type=&location=&saved=).
import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import BackLink from "@/components/layout/BackLink"
import { Card } from "@/components/ui/card"
import JobFilters from "@/components/jobs/JobFilters"
import JobList from "@/components/jobs/JobList"
import { getMe } from "@/server/auth.server.actions"
import { getJobs } from "@/server/jobs.server.actions"

interface JobsPageProps {
  searchParams: Promise<{ q?: string; type?: string; location?: string; saved?: string; from?: string }>
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const t = await getTranslations("Jobs")
  const { q, type, location, saved, from } = await searchParams
  const user = await getMe()
  if (!user) redirect("/login")

  const allJobs = await getJobs("", "", "")
  const foundJobs = await getJobs(q ?? "", type ?? "", location ?? "")
  if (!allJobs || !foundJobs) return <p role="alert" className="p-4 text-sm text-red-600">{t("loadError")}</p>

  const jobs = saved ? foundJobs.filter((el) => el.saved) : foundJobs

  return (
    <div className="mx-auto flex max-w-[880px] min-w-0 flex-col gap-4">
      {from && <BackLink />}
      <JobFilters
        q={q ?? ""}
        type={type ?? ""}
        location={location ?? ""}
        saved={saved !== undefined}
        types={[...new Set(allJobs.map((el) => el.type))]}
        locations={[...new Set(allJobs.map((el) => el.location))]}
      />
      {jobs.length === 0 && (
        <Card className="items-center gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <img src="/photos/studio-portfolio.webp" alt="" width={460} height={316} className="mt-4 h-auto w-full max-w-[160px]" />
          <p className="p-4 text-sm text-gray-500">{t("empty")}</p>
        </Card>
      )}
      {jobs.length > 0 && <JobList jobs={jobs} />}
    </div>
  )
}
