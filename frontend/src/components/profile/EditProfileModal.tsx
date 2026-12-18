// OWNER: DEV 1 — Modal form for editing the current user's profile intro details.
"use client"

import { useTranslations } from "next-intl"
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
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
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
    <Modal open onClose={onClose} title={t("editIntro")}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 [&_input]:h-10 [&_:is(input,textarea)]:border-gray-300! [&_:is(input,textarea)]:text-base! md:[&_:is(input,textarea)]:text-sm!
        [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]! [&_:is(input,textarea)]:focus-visible:ring-blue-100">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="firstName">{t("firstName")}</Label>
            <Input id="firstName" name="firstName" defaultValue={profile.firstName} minLength={2} maxLength={50} required />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="lastName">{t("lastName")}</Label>
            <Input id="lastName" name="lastName" defaultValue={profile.lastName} minLength={2} maxLength={50} required />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="headline">{t("headline")}</Label>
          <Input id="headline" name="headline" defaultValue={profile.headline} maxLength={100} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="location">{t("location")}</Label>
          <Input id="location" name="location" defaultValue={profile.location} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="about">{t("about")}</Label>
          <Textarea className="min-h-24" id="about" name="about" defaultValue={profile.about} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="avatarUrl">{t("photoUrl")}</Label>
            <Input id="avatarUrl" name="avatarUrl" defaultValue={profile.avatarUrl} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="coverUrl">{t("coverUrl")}</Label>
            <Input id="coverUrl" name="coverUrl" defaultValue={profile.coverUrl} />
          </div>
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
