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
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={item?.title} required />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" defaultValue={item?.company} required />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="experienceLocation">Location</Label>
          <Input id="experienceLocation" name="location" defaultValue={item?.location} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <Label htmlFor="startDate">Start date</Label>
            <Input id="startDate" type="month" name="startDate" defaultValue={item?.startDate} required />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="endDate">End date</Label>
            <Input id="endDate" type="month" name="endDate" defaultValue={item?.endDate} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" defaultValue={item?.description} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={saving}
          className="self-end rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
        >
          Save
        </Button>
      </form>
    </Modal>
  )
}
