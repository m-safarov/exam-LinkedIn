// OWNER: DEV 1 — Profile education list section with add and delete actions.
"use client"

import { useState, type FormEvent } from "react"
import { GraduationCap, Plus, Trash2 } from "lucide-react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addEducation, deleteEducation } from "@/server/users.server.actions"
import type { Education } from "@/types"

interface EducationSectionProps {
  education: Education[]
  isOwner: boolean
}

export default function EducationSection({ education, isOwner }: EducationSectionProps) {
  const [addOpen, setAddOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const closeAdd = () => {
    setError("")
    setAddOpen(false)
  }

  const closeDelete = () => {
    setDeleteError("")
    setDeleteId(null)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const message = await addEducation(new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)

    closeAdd()
  }

  const handleDelete = async () => {
    const message = await deleteEducation(deleteId as number)
    if (message) return setDeleteError(message)

    closeDelete()
  }

  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">Education</h2>
        {isOwner && (
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label="Add education"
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
        {education.map((el) => (
          <li key={el.id} className="group relative flex gap-3 py-5 last:pb-0 md:gap-5">
            <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-linear-to-br from-white via-teal-50
              to-teal-200 text-[#09645f]
              shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#bee4dd,0_3px_0_#acd9d2,0_8px_12px_-5px_#0b427439]
              motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-[2px]
              motion-safe:group-hover:rotate-[-3deg]">
              <GraduationCap />
            </div>
            <div className="min-w-0 flex-1 text-[15px] leading-6 wrap-anywhere text-slate-800">
              <h3 className="text-base font-semibold wrap-anywhere text-[#10243e] md:text-[17px]">{el.school}</h3>
              <p className="wrap-break-word">{[el.degree, el.field].filter(Boolean).join(", ")}</p>
              <p className="text-sm leading-6 text-[#526174]">
                {el.startYear} - {el.endYear}
              </p>
            </div>
            {isOwner && (
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                aria-label="Delete education"
                className="size-10 rounded-xl text-slate-500 hover:bg-red-50 hover:text-[#b42318] hover:border-red-100 focus-visible:ring-red-300
                  duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                  motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                onClick={() => setDeleteId(el.id)}
              >
                <Trash2 className="size-[17px]" />
              </Button>
            )}
          </li>
        ))}
      </ul>
      <Modal open={addOpen} onClose={closeAdd} title="Add education">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-slate-800 sm:gap-4 [&_label]:font-semibold [&_label]:transition-colors [&_div:focus-within>label]:text-[#0757a7]
          [&_input]:min-w-0 [&_textarea]:min-w-0 [&_:is(input,textarea)]:rounded-xl! [&_:is(input,textarea)]:border-slate-300!
          [&_:is(input,textarea)]:bg-[#f9fbfd]
          [&_:is(input,textarea)]:px-3! [&_:is(input,textarea)]:text-base! [&_:is(input,textarea)]:shadow-[inset_0_2px_3px_#132c4e0a]
          [&_:is(input,textarea)]:duration-[160ms] [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]!
          [&_:is(input,textarea)]:focus-visible:bg-white
          [&_:is(input,textarea)]:focus-visible:ring-blue-100 motion-reduce:[&_*]:transition-none">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="school">School</Label>
            <Input className="h-11" id="school" name="school" required />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="degree">Degree</Label>
            <Input className="h-11" id="degree" name="degree" />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="field">Field of study</Label>
            <Input className="h-11" id="field" name="field" />
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="startYear">Start year</Label>
              <Input className="h-11" id="startYear" type="number" name="startYear" min={1900} max={2100} required />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="endYear">End year</Label>
              <Input className="h-11" id="endYear" type="number" name="endYear" min={1900} max={2100} required />
            </div>
          </div>
          {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
          <Button
            type="submit"
            disabled={saving}
            className="sm:self-end h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5 text-white font-semibold!
              shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
              active:shadow-[inset_0_2px_5px_#002f6659]
              disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100 disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none
              focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
              duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
              motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
          >
            Save
          </Button>
        </form>
      </Modal>
      <Modal open={deleteId !== null} onClose={closeDelete} title="Delete education?">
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
