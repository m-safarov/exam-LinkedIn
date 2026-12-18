// OWNER: DEV 1 — Modal form for editing the current user's profile intro details.
"use client"

import { useState, type FormEvent } from "react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile } from "@/server/users.server.actions"
import type { User } from "@/types"

interface EditProfileModalProps {
  profile: User
  onClose: () => void
}

export default function EditProfileModal({ profile, onClose }: EditProfileModalProps) {
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const message = await updateProfile(new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)

    onClose()
  }

  return (
    <Modal open onClose={onClose} title="Edit intro">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" name="firstName" defaultValue={profile.firstName} minLength={2} maxLength={50} required />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" name="lastName" defaultValue={profile.lastName} minLength={2} maxLength={50} required />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="headline">Headline</Label>
          <Input id="headline" name="headline" defaultValue={profile.headline} maxLength={100} />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue={profile.location} />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="about">About</Label>
          <Textarea id="about" name="about" defaultValue={profile.about} />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="avatarUrl">Photo URL</Label>
          <Input id="avatarUrl" name="avatarUrl" defaultValue={profile.avatarUrl} />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="coverUrl">Cover URL</Label>
          <Input id="coverUrl" name="coverUrl" defaultValue={profile.coverUrl} />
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
