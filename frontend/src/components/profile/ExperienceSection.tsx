// OWNER: DEV 1 — Profile work experience list section with edit and delete actions.
"use client"

import { useState } from "react"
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
  const [addOpen, setAddOpen] = useState(false)
  const [editItem, setEditItem] = useState<Experience | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState("")

  const closeDelete = () => {
    setDeleteError("")
    setDeleteId(null)
  }

  const handleDelete = async () => {
    const message = await deleteExperience(deleteId as number)
    if (message) return setDeleteError(message)

    closeDelete()
  }

  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">Experience</h2>
        {isOwner && (
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label="Add experience"
            className="size-10 rounded-full border-slate-200 bg-white text-[#225789] shadow-xs hover:border-blue-200 hover:bg-blue-50 hover:text-[#064d99]
              focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
              duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
              motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
            onClick={() => setAddOpen(true)}
          >
            <Plus className="size-[21px]" />
          </Button>
        )}
      </div>
      <ul className="[&>li:not(:last-child)]:before:absolute [&>li:not(:last-child)]:before:top-16 [&>li:not(:last-child)]:before:bottom-[-20px]
        [&>li:not(:last-child)]:before:left-6 [&>li:not(:last-child)]:before:w-px [&>li:not(:last-child)]:before:bg-slate-200">
        {experience.map((el) => (
          <li key={el.id} className="group relative flex gap-3 py-5 last:pb-0 md:gap-5">
            <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-linear-to-br from-white via-sky-50
              to-blue-200 text-[#0960aa]
              shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]
              motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-[2px]
              motion-safe:group-hover:rotate-[-3deg]">
              <Building2 />
            </div>
            <div className="min-w-0 flex-1 text-[15px] leading-6 wrap-anywhere text-slate-800">
              <h3 className="text-base font-semibold wrap-anywhere text-[#10243e] md:text-[17px]">{el.title}</h3>
              <p className="wrap-break-word">{el.company}</p>
              <p className="text-sm leading-6 text-[#526174]">
                {new Date(el.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })} -{" "}
                {el.endDate
                  ? new Date(el.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
                  : "Present"}
              </p>
              <p className="text-sm leading-6 text-[#526174]">{el.location}</p>
              <p className="mt-2 whitespace-pre-line wrap-break-word">{el.description}</p>
            </div>
            {isOwner && (
              <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label="Edit experience"
                  className="size-10 rounded-full border-slate-200 bg-white text-[#225789] shadow-xs hover:border-blue-200 hover:bg-blue-50 hover:text-[#064d99]
                    focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
                    duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                    motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                  onClick={() => setEditItem(el)}
                >
                  <Pencil className="size-[17px]" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label="Delete experience"
                  className="size-10 rounded-xl text-slate-500 hover:bg-red-50 hover:text-[#b42318] hover:border-red-100 focus-visible:ring-red-300
                    duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                    motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                  onClick={() => setDeleteId(el.id)}
                >
                  <Trash2 className="size-[17px]" />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {addOpen && <AddExperienceModal onClose={() => setAddOpen(false)} />}
      {editItem && <AddExperienceModal item={editItem} onClose={() => setEditItem(null)} />}
      <Modal open={deleteId !== null} onClose={closeDelete} title="Delete experience?">
        {deleteError && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{deleteError}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <Button type="button" variant="outline" className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
            focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
            duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
            motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!" onClick={closeDelete}>
            Cancel
          </Button>
          <Button
            type="button"
            className="h-11 rounded-xl border-red-800 bg-linear-to-b from-[#c73731] to-[#ab211b] px-5 font-semibold! text-white shadow-[0_2px_0_#881a16]
              hover:brightness-[0.94] active:shadow-none
              focus-visible:ring-red-300 duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
              motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
