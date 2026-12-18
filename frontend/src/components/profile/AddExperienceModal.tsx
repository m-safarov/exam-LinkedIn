// OWNER: DEV 1 — Modal form for adding or editing work experience on a profile.
"use client"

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
    <Modal open onClose={onClose} title={item ? "Edit experience" : "Add experience"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-slate-800 sm:gap-4 [&_label]:font-semibold [&_label]:transition-colors [&_div:focus-within>label]:text-[#0757a7]
        [&_input]:min-w-0 [&_textarea]:min-w-0 [&_:is(input,textarea)]:rounded-xl! [&_:is(input,textarea)]:border-slate-300!
        [&_:is(input,textarea)]:bg-[#f9fbfd]
        [&_:is(input,textarea)]:px-3! [&_:is(input,textarea)]:text-base! [&_:is(input,textarea)]:shadow-[inset_0_2px_3px_#132c4e0a]
        [&_:is(input,textarea)]:duration-[160ms] [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]!
        [&_:is(input,textarea)]:focus-visible:bg-white
        [&_:is(input,textarea)]:focus-visible:ring-blue-100 motion-reduce:[&_*]:transition-none">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input className="h-11" id="title" name="title" defaultValue={item?.title} required />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="company">Company</Label>
          <Input className="h-11" id="company" name="company" defaultValue={item?.company} required />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="experienceLocation">Location</Label>
          <Input className="h-11" id="experienceLocation" name="location" defaultValue={item?.location} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 sm:gap-4">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="startDate">Start date</Label>
            <Input className="h-11" id="startDate" type="month" name="startDate" defaultValue={item?.startDate} required />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="endDate">End date</Label>
            <Input className="h-11" id="endDate" type="month" name="endDate" defaultValue={item?.endDate} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea className="min-h-24" id="description" name="description" defaultValue={item?.description} />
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
  )
}
