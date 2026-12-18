// OWNER: DEV 1 — Search form for querying jobs by keyword.
"use client"

import { Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface JobFiltersProps {
  q: string
}

export default function JobFilters({ q }: JobFiltersProps) {
  const router = useRouter()
  const [query, setQuery] = useState(q)

  // 1 сония баъди навиштан худаш меҷӯяд; ҳарфи нав таймерро аз нав сар мекунад
  useEffect(() => {
    const text = query.trim()
    if (!text) return

    const timer = setTimeout(() => {
      router.push(`/jobs?q=${encodeURIComponent(text)}`)
    }, 1000)

    return () => clearTimeout(timer)
  }, [query, router])

  const onType = (value: string) => {
    setQuery(value)
    if (!value) router.replace("/jobs")
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    router.push(`/jobs?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <h1 className="text-xl font-semibold text-black/90">Jobs</h1>
        <form onSubmit={handleSubmit} className="flex min-w-0 flex-1 items-center gap-2">
          <div className="relative flex min-w-0 flex-1 flex-col gap-1">
            <Label htmlFor="job-search" className="sr-only">Search jobs</Label>
            <Search className="pointer-events-none absolute top-3 left-3 size-[16px] text-black/60" />
            <Input
              id="job-search"
              type="search"
              className="h-10 rounded-full! border-gray-300! pl-9! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100"
              placeholder="Search jobs"
              value={query}
              onChange={(e) => onType(e.target.value)}
            />
          </div>
          <Button type="submit" className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]">
            Search
          </Button>
        </form>
      </div>
    </Card>
  )
}
