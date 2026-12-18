// OWNER: DEV 1 — Apply button that opens ApplyModal and switches to Applied state.
"use client"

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
        className="mt-4 self-start rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
        onClick={() => setOpen(true)}
      >
        {job.applied ? "Applied" : "Apply"}
      </Button>
      {job.applied && <p className="mt-2 text-sm text-black/60">Ариза фиристода шуд</p>}
      {open && <ApplyModal jobId={job.id} onClose={() => setOpen(false)} />}
    </>
  )
}
