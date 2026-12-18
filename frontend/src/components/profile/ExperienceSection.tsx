// OWNER: DEV 1 — Profile work experience list section with edit and delete actions.
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { toast } from "sonner"
import { Building2, Pencil, Plus, Trash2 } from "lucide-react"
import AddExperienceModal from "@/components/profile/AddExperienceModal"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { deleteExperience } from "@/server/users.server.actions"
import type { Experience } from "@/types"

interface ExperienceSectionProps {
  experience: Experience[]
  isOwner: boolean
}

export default function ExperienceSection({ experience, isOwner }: ExperienceSectionProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const [addOpen, setAddOpen] = useState(false)
  const [editItem, setEditItem] = useState<Experience | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [saving, setSaving] = useState(false)

  const closeDelete = () => {
    setDeleteError("")
    setDeleteId(null)
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await deleteExperience(deleteId as number)
    setSaving(false)
    if (message) return setDeleteError(message)

    toast.success(common("deleted"))
    closeDelete()
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-black/90">{t("experience")}</h2>
        {isOwner && (
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label={t("addExperience")}
            className="rounded-full text-black/60"
            onClick={() => setAddOpen(true)}
          >
            <Plus className="size-[24px]" />
          </Button>
        )}
      </div>
      {isOwner && experience.length === 0 && (
        <p className="mt-2 text-sm text-black/60">{t("experienceEmpty")}</p>
      )}
      <ul className="divide-y divide-gray-200">
        {experience.map((el) => (
          <li key={el.id} className="flex gap-3 py-4 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#edf3f8] text-[#0a66c2] md:size-12">
              <Building2 />
            </div>
            <div className="min-w-0 flex-1 text-sm leading-6 wrap-anywhere text-black/90">
              <h3 className="text-base font-semibold wrap-break-word">{el.title}</h3>
              <p className="wrap-break-word">{el.company}</p>
              <p className="text-sm text-black/60">
                {new Date(el.startDate).toLocaleDateString(common("dateLocale"), { month: "short", year: "numeric", timeZone: "UTC" })} -{" "}
                {el.endDate
                  ? new Date(el.endDate).toLocaleDateString(common("dateLocale"), { month: "short", year: "numeric", timeZone: "UTC" })
                  : t("present")}
              </p>
              <p className="text-sm text-black/60">{el.location}</p>
              <p className="mt-2 whitespace-pre-line wrap-break-word empty:hidden">{el.description}</p>
            </div>
            {isOwner && (
              <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label={t("editExperience")}
                  className="rounded-full text-black/60"
                  onClick={() => setEditItem(el)}
                >
                  <Pencil className="size-[20px]" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label={t("deleteExperience")}
                  className="rounded-full text-black/60"
                  onClick={() => setDeleteId(el.id)}
                >
                  <Trash2 className="size-[20px]" />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {addOpen && <AddExperienceModal onClose={() => setAddOpen(false)} />}
      {editItem && <AddExperienceModal item={editItem} onClose={() => setEditItem(null)} />}
      <Modal open={deleteId !== null} onClose={closeDelete} title={t("deleteExperienceTitle")}>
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
