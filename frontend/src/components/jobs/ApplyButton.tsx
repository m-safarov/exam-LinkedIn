// OWNER: DEV 1 — Apply button that opens ApplyModal and switches to Applied state.
"use client"

import { Check, SendHorizontal } from "lucide-react"
import { useState } from "react"
import ApplyModal from "@/components/jobs/ApplyModal"
import { Button } from "@/components/ui/button"
import type { Job } from "@/types"

interface ApplyButtonProps {
  job: Job
}

export default function ApplyButton({ job }: ApplyButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        type="button"
        disabled={job.applied}
        className="group mt-6 min-w-[150px] self-stretch sm:self-start h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5
          text-white font-semibold!
          shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
          active:shadow-[inset_0_2px_5px_#002f6659]
          disabled:duration-[240ms] disabled:border-teal-200 disabled:bg-none disabled:bg-teal-50 disabled:text-teal-800 disabled:opacity-100 disabled:shadow-none
          focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
          duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
          motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!
          relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[100%]
          before:bg-[image:linear-gradient(112deg,transparent_32%,#ffffff38_50%,transparent_68%)] motion-safe:hover:before:translate-x-[100%]
          motion-safe:hover:before:transition-transform motion-safe:hover:before:duration-[350ms]"
        onClick={() => setOpen(true)}
      >
        <SendHorizontal className="group-disabled:hidden motion-safe:transition-transform motion-safe:group-hover:translate-x-[2px]" />
        <Check className="hidden group-disabled:block" />
        {job.applied ? "Applied" : "Apply"}
      </Button>
      {job.applied && <p className="mt-4 text-sm font-medium text-teal-800">Ариза фиристода шуд</p>}
      {open && <ApplyModal jobId={job.id} onClose={() => setOpen(false)} />}
    </>
  )
}
