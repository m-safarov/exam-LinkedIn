// OWNER: DEV 1 — Search form for querying jobs by keyword.
"use client"

import { Search } from "lucide-react"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useEffect, useState, type FormEvent } from "react"
import RecentList from "@/components/search/RecentList"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getRecent, removeRecent, saveRecent } from "@/server/users.server.actions"

interface JobFiltersProps {
  q: string
}

export default function JobFilters({ q }: JobFiltersProps) {
  const t = useTranslations("Jobs")
  const router = useRouter()
  const [query, setQuery] = useState(q)
  const [recent, setRecent] = useState<string[]>([])

  // 1 сония баъди навиштан худаш меҷӯяд; ҳарфи нав таймерро аз нав сар мекунад
  useEffect(() => {
    const text = query.trim()
    if (!text) return

    const timer = setTimeout(async () => {
      router.push(`/jobs?q=${encodeURIComponent(text)}`)
      setRecent(await saveRecent("jobs", text))
    }, 1000)

    return () => clearTimeout(timer)
  }, [query, router])

  const onType = (value: string) => {
    setQuery(value)
    if (!value) router.replace("/jobs")
  }

  const onSearchFocus = async () => {
    setRecent(await getRecent("jobs"))
  }

  const onRemoveRecent = async (value: string) => {
    setRecent(await removeRecent("jobs", value))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    router.push(`/jobs?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <Card className="gap-0 overflow-visible rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <h1 className="text-xl font-semibold text-black/90">{t("title")}</h1>
        <form onSubmit={handleSubmit} className="flex min-w-0 flex-1 items-center gap-2">
          <div className="group relative flex min-w-0 flex-1 flex-col gap-1">
            <Label htmlFor="job-search" className="sr-only">{t("searchJobs")}</Label>
            <Search className="pointer-events-none absolute top-3 left-3 size-[16px] text-black/60" />
            <Input
              id="job-search"
              type="search"
              className="h-10 rounded-full! border-gray-300! pl-9! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100"
              placeholder={t("searchJobs")}
              value={query}
              onChange={(e) => onType(e.target.value)}
              onFocus={onSearchFocus}
            />
            {!query && recent.length > 0 && (
              <RecentList recent={recent} onSelect={onType} onRemove={onRemoveRecent} />
            )}
          </div>
          <Button type="submit" className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]">
            {t("search")}
          </Button>
        </form>
      </div>
    </Card>
  )
}
