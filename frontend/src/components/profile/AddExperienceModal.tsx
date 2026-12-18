// OWNER: DEV 1 — Modal form for adding or editing work experience on a profile.
"use client"

import { useTranslations } from "next-intl"
import { useState, type FormEvent } from "react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { addExperience, updateExperience } from "@/server/users.server.actions"
import type { Experience } from "@/types"

interface AddExperienceModalProps {
  item?: Experience
  onClose: () => void
}

export default function AddExperienceModal({ item, onClose }: AddExperienceModalProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setSaving(true)
    const message = await (item ? updateExperience(item.id, formData) : addExperience(formData))
    setSaving(false)
    if (message) return setError(message)

    onClose()
  }

  return (
    <Modal open onClose={onClose} title={item ? t("editExperience") : t("addExperience")}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 [&_input]:h-10 [&_:is(input,textarea)]:border-gray-300! [&_:is(input,textarea)]:text-base! md:[&_:is(input,textarea)]:text-sm!
        [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]! [&_:is(input,textarea)]:focus-visible:ring-blue-100">
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="title">{t("jobTitle")}</Label>
          <Input id="title" name="title" defaultValue={item?.title} required />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="company">{t("company")}</Label>
          <Input id="company" name="company" defaultValue={item?.company} required />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="experienceLocation">{t("location")}</Label>
          <Input id="experienceLocation" name="location" defaultValue={item?.location} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="startDate">{t("startDate")}</Label>
            <Input id="startDate" type="month" name="startDate" defaultValue={item?.startDate} required />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="endDate">{t("endDate")}</Label>
            <Input id="endDate" type="month" name="endDate" defaultValue={item?.endDate} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="description">{t("description")}</Label>
          <Textarea className="min-h-24" id="description" name="description" defaultValue={item?.description} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={saving}
          className="sm:self-end h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
        >
          {common("save")}
        </Button>
      </form>
    </Modal>
  )
}
