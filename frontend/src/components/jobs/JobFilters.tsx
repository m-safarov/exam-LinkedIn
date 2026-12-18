// OWNER: DEV 1 — Search form for querying jobs by keyword.
"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface JobFiltersProps {
  q: string
}

export default function JobFilters({ q }: JobFiltersProps) {
  const router = useRouter()
  const [query, setQuery] = useState(q)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    router.push(`/jobs?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input aria-label="Search jobs" placeholder="Search jobs" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button type="submit" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]">
          Search
        </Button>
      </form>
    </Card>
  )
}
