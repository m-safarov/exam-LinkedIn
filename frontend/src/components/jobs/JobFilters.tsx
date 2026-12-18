// OWNER: DEV 1 — Search form for querying jobs by keyword.
"use client"

import { Search } from "lucide-react"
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
    <Card className="relative isolate gap-0 rounded-[20px] border border-[#cbddeb] bg-[#dfeef8] p-3 shadow-[inset_0_1px_0_white,0_3px_8px_#1b45670a] ring-0
      sm:px-12 sm:py-9 md:px-20
      bg-[image:linear-gradient(105deg,#b3d8ef,#edf6fb_42%,#dbecf9_65%,#a9cbeb)]
      before:absolute before:inset-0 before:-z-10
      before:bg-[image:repeating-linear-gradient(123deg,#ffffffae_0px,#ffffff45_3px,#4276b015_23px,#245e9c44_27px,#c6e2f8_28px)]
      before:[mask-image:linear-gradient(95deg,black,transparent_26%,transparent_65%,black)]
      after:pointer-events-none after:absolute after:inset-0 after:-z-10
      after:bg-[image:linear-gradient(160deg,#ffffff80,transparent_44%,#177eb735)]
      motion-safe:after:transition-opacity motion-safe:after:duration-300 focus-within:after:opacity-0">
      <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-[792px] items-center gap-1.5 rounded-2xl border border-white bg-white p-1.5 text-[#526174]
        shadow-[0_2px_4px_#124b7615,0_10px_24px_-9px_#15477747] sm:gap-3 sm:p-2
        transition-[border-color,box-shadow] duration-[160ms] focus-within:border-[#0a66c2] focus-within:ring-[3px]
        focus-within:ring-[#0a66c2]/20 focus-within:text-[#0a66c2] [&>svg]:transition-colors [&>svg]:duration-[160ms] motion-reduce:[&>svg]:transition-none motion-reduce:transition-none">
        <Search className="ml-1 size-4 shrink-0 sm:ml-3 sm:size-5" />
        <Input className="h-11 min-w-0 rounded-xl! border-0! bg-transparent px-0! text-base! text-slate-900 shadow-none placeholder:text-[#526174]
          focus-visible:ring-0 motion-reduce:transition-none" aria-label="Search jobs" placeholder="Search jobs" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button type="submit" className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-3 sm:px-6 text-white font-semibold!
          shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
          active:shadow-[inset_0_2px_5px_#002f6659]
          focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
          duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
          motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!
          relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[100%]
          before:bg-[image:linear-gradient(112deg,transparent_32%,#ffffff38_50%,transparent_68%)] motion-safe:hover:before:translate-x-[100%]
          motion-safe:hover:before:transition-transform motion-safe:hover:before:duration-[350ms]">
          Search
        </Button>
      </form>
    </Card>
  )
}
