// OWNER: DEV 1 — Modal dialog for submitting a job application (coverLetter and cvUrl).
"use client"

import { useTranslations } from "next-intl"
import { useState, type FormEvent } from "react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { applyToJob } from "@/server/jobs.server.actions"

interface ApplyModalProps {
  jobId: number
  onClose: () => void
}

export default function ApplyModal({ jobId, onClose }: ApplyModalProps) {
  const t = useTranslations("Jobs")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const message = await applyToJob(jobId, new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)

    onClose()
  }

  return (
    <Modal open onClose={onClose} title={t("apply")}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="coverLetter">{t("coverLetter")}</Label>
          <Textarea className="min-h-32 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="coverLetter" name="coverLetter" required />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="cvUrl">{t("cvUrl")}</Label>
          <Input className="h-10 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="cvUrl" name="cvUrl" />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={saving}
          className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182] sm:self-end"
        >
          {t("send")}
        </Button>
      </form>
    </Modal>
  )
}
