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
        className="group mt-5 h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182] disabled:bg-green-50 disabled:text-green-800 disabled:opacity-100 sm:self-start"
        onClick={() => setOpen(true)}
      >
        <SendHorizontal className="group-disabled:hidden" />
        <Check className="hidden group-disabled:block" />
        {job.applied ? "Applied" : "Apply"}
      </Button>
      {job.applied && <p className="mt-2 text-sm text-green-800">Ариза фиристода шуд</p>}
      {open && <ApplyModal jobId={job.id} onClose={() => setOpen(false)} />}
    </>
  )
}
