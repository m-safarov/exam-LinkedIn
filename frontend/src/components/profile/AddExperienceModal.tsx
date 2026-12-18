// OWNER: DEV 1 — Modal form for adding or editing work experience on a profile.
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addExperience, updateExperience } from "@/server/users.server.actions"
import type { Experience, ExperienceInput } from "@/types"

interface AddExperienceModalProps {
  item?: Experience
  onClose: () => void
}

export default function AddExperienceModal({ item, onClose }: AddExperienceModalProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const [error, setError] = useState("")
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ExperienceInput>({
    defaultValues: {
      title: item?.title,
      company: item?.company,
      location: item?.location,
      startDate: item?.startDate,
      endDate: item?.endDate,
      description: item?.description,
    },
  })

  const onSubmit = async (data: ExperienceInput) => {
    const message = await (item ? updateExperience(item.id, data) : addExperience(data))
    if (message) return setError(message)

    toast.success(common("saved"))
    onClose()
  }

  return (
    <Modal open onClose={onClose} title={item ? t("editExperience") : t("addExperience")}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 [&_input]:h-10 [&_:is(input,textarea)]:border-gray-300! [&_:is(input,textarea)]:text-base! md:[&_:is(input,textarea)]:text-sm!
        [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]! [&_:is(input,textarea)]:focus-visible:ring-blue-100">
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="title">{t("jobTitle")}</Label>
          <Input id="title" aria-invalid={errors.title !== undefined} {...register("title", { required: errorText("Title is required") })} />
          {errors.title && <p role="alert" className="text-sm text-red-600">{errors.title.message}</p>}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="company">{t("company")}</Label>
          <Input id="company" aria-invalid={errors.company !== undefined} {...register("company", { required: errorText("Company is required") })} />
          {errors.company && <p role="alert" className="text-sm text-red-600">{errors.company.message}</p>}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="experienceLocation">{t("location")}</Label>
          <Input id="experienceLocation" {...register("location")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="startDate">{t("startDate")}</Label>
            <Input id="startDate" type="month" aria-invalid={errors.startDate !== undefined} {...register("startDate", { required: errorText("Start date is required") })} />
            {errors.startDate && <p role="alert" className="text-sm text-red-600">{errors.startDate.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="endDate">{t("endDate")}</Label>
            <Input id="endDate" type="month" {...register("endDate")} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="description">{t("description")}</Label>
          <Textarea className="min-h-24" id="description" {...register("description")} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="sm:self-end h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
        >
          {common("save")}
        </Button>
      </form>
    </Modal>
  )
}
