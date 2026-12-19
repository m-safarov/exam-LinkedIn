// OWNER: DEV 1 — Modal dialog for submitting a job application (coverLetter and cvUrl).
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { applyToJob } from "@/server/jobs.server.actions"
import type { ApplyJobPayload } from "@/types"

interface ApplyModalProps {
  jobId: number
  onClose: () => void
}

export default function ApplyModal({ jobId, onClose }: ApplyModalProps) {
  const t = useTranslations("Jobs")
  const errorText = useTranslations("Errors")
  const [error, setError] = useState("")
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ApplyJobPayload>()

  const onSubmit = async (data: ApplyJobPayload) => {
    const message = await applyToJob(jobId, data)
    if (message) return setError(message)

    onClose()
  }

  return (
    <Modal open onClose={onClose} title={t("apply")}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="coverLetter">{t("coverLetter")}</Label>
          <Textarea className="min-h-32 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="coverLetter" aria-invalid={errors.coverLetter !== undefined} {...register("coverLetter", { required: errorText("Cover letter is required") })} />
          {errors.coverLetter && <p role="alert" className="text-sm text-red-600">{errors.coverLetter.message}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="cvUrl">{t("cvUrl")}</Label>
          <Input className="h-10 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100" id="cvUrl" {...register("cvUrl")} />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182] sm:self-end"
        >
          {t("send")}
        </Button>
      </form>
    </Modal>
  )
}
