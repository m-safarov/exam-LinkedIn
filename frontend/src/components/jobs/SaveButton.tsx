// OWNER: DEV 1 — Save button that adds a job to saved jobs or removes it.
"use client"

import { Bookmark } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toggleSave } from "@/server/jobs.server.actions"
import type { Job } from "@/types"

interface SaveButtonProps {
  job: Job
}

export default function SaveButton({ job }: SaveButtonProps) {
  const t = useTranslations("Jobs")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    const message = await toggleSave(job.id)
    setSaving(false)
    setError(message ?? "")
  }

  return (
    <div className="ml-auto shrink-0">
      <Button
        type="button"
        variant="outline"
        aria-pressed={job.saved}
        disabled={saving}
        className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50 aria-pressed:[&_svg]:fill-current"
        onClick={handleSave}
      >
        <Bookmark />
        {job.saved ? t("saved") : t("save")}
      </Button>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}
