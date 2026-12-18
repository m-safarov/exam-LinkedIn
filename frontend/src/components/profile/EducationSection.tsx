// OWNER: DEV 1 — Profile education list section with add and delete actions.
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { GraduationCap, Plus, Trash2 } from "lucide-react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addEducation, deleteEducation } from "@/server/users.server.actions"
import type { Education, EducationInput } from "@/types"

interface EducationSectionProps {
  education: Education[]
  isOwner: boolean
}

export default function EducationSection({ education, isOwner }: EducationSectionProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const [addOpen, setAddOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EducationInput>()

  const closeAdd = () => {
    reset()
    setError("")
    setAddOpen(false)
  }

  const closeDelete = () => {
    setDeleteError("")
    setDeleteId(null)
  }

  const onSubmit = async (data: EducationInput) => {
    const message = await addEducation(data)
    if (message) return setError(message)

    toast.success(common("saved"))
    closeAdd()
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await deleteEducation(deleteId as number)
    setSaving(false)
    if (message) return setDeleteError(message)

    toast.success(common("deleted"))
    closeDelete()
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-black/90">{t("education")}</h2>
        {isOwner && (
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label={t("addEducation")}
            className="rounded-full text-black/60"
            onClick={() => setAddOpen(true)}
          >
            <Plus className="size-[24px]" />
          </Button>
        )}
      </div>
      {isOwner && education.length === 0 && (
        <p className="mt-2 text-sm text-black/60">{t("educationEmpty")}</p>
      )}
      <ul className="divide-y divide-gray-200">
        {education.map((el) => (
          <li key={el.id} className="flex gap-3 py-4 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#edf3f8] text-[#0a66c2] md:size-12">
              <GraduationCap />
            </div>
            <div className="min-w-0 flex-1 text-sm leading-6 wrap-anywhere text-black/90">
              <h3 className="text-base font-semibold wrap-break-word">{el.school}</h3>
              <p className="wrap-break-word">{[el.degree, el.field].filter(Boolean).join(", ")}</p>
              <p className="text-sm text-black/60">
                {el.startYear} - {el.endYear}
              </p>
            </div>
            {isOwner && (
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                aria-label={t("deleteEducation")}
                className="rounded-full text-black/60"
                onClick={() => setDeleteId(el.id)}
              >
                <Trash2 className="size-[20px]" />
              </Button>
            )}
          </li>
        ))}
      </ul>
      <Modal open={addOpen} onClose={closeAdd} title={t("addEducation")}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 [&_input]:h-10 [&_input]:border-gray-300! [&_input]:text-base! md:[&_input]:text-sm!
          [&_input]:focus-visible:border-[#0a66c2]! [&_input]:focus-visible:ring-blue-100">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="school">{t("school")}</Label>
            <Input id="school" aria-invalid={errors.school !== undefined} {...register("school", { required: errorText("School is required") })} />
            {errors.school && <p role="alert" className="text-sm text-red-600">{errors.school.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="degree">{t("degree")}</Label>
            <Input id="degree" {...register("degree")} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="field">{t("field")}</Label>
            <Input id="field" {...register("field")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-1">
              <Label htmlFor="startYear">{t("startYear")}</Label>
              <Input id="startYear" type="number" aria-invalid={errors.startYear !== undefined} {...register("startYear", { valueAsNumber: true, required: errorText("Start year is required"), min: { value: 1900, message: errorText("Invalid year") }, max: { value: 2100, message: errorText("Invalid year") } })} />
              {errors.startYear && <p role="alert" className="text-sm text-red-600">{errors.startYear.message}</p>}
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <Label htmlFor="endYear">{t("endYear")}</Label>
              <Input id="endYear" type="number" aria-invalid={errors.endYear !== undefined} {...register("endYear", { valueAsNumber: true, required: errorText("End year is required"), min: { value: 1900, message: errorText("Invalid year") }, max: { value: 2100, message: errorText("Invalid year") } })} />
              {errors.endYear && <p role="alert" className="text-sm text-red-600">{errors.endYear.message}</p>}
            </div>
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
      <Modal open={deleteId !== null} onClose={closeDelete} title={t("deleteEducationTitle")}>
        {deleteError && <p className="mb-4 text-sm text-red-600">{deleteError}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" className="h-10 rounded-full px-4" onClick={closeDelete}>
            {common("cancel")}
          </Button>
          <Button
            type="button"
            disabled={saving}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            onClick={handleDelete}
          >
            {common("delete")}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
