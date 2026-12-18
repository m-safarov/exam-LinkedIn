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
      <form onSubmit={handleSubmit} className="grid grid-cols-[minmax(0,1fr)] min-[360px]:grid-cols-2 gap-3 text-slate-800 sm:gap-4 [&_label]:font-semibold [&_label]:transition-colors [&_div:focus-within>label]:text-[#0757a7]
        [&_input]:min-w-0 [&_textarea]:min-w-0 [&_:is(input,textarea)]:rounded-xl! [&_:is(input,textarea)]:border-slate-300!
        [&_:is(input,textarea)]:bg-[#f9fbfd]
        [&_:is(input,textarea)]:px-3! [&_:is(input,textarea)]:text-base! [&_:is(input,textarea)]:shadow-[inset_0_2px_3px_#132c4e0a]
        [&_:is(input,textarea)]:duration-[160ms] [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]!
        [&_:is(input,textarea)]:focus-visible:bg-white
        [&_:is(input,textarea)]:focus-visible:ring-blue-100 motion-reduce:[&_*]:transition-none">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="firstName">First name</Label>
          <Input className="h-11" id="firstName" name="firstName" defaultValue={profile.firstName} minLength={2} maxLength={50} required />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="lastName">Last name</Label>
          <Input className="h-11" id="lastName" name="lastName" defaultValue={profile.lastName} minLength={2} maxLength={50} required />
        </div>
        <div className="col-span-full flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="headline">Headline</Label>
          <Input className="h-11" id="headline" name="headline" defaultValue={profile.headline} maxLength={100} />
        </div>
        <div className="col-span-full flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="location">Location</Label>
          <Input className="h-11" id="location" name="location" defaultValue={profile.location} />
        </div>
        <div className="col-span-full flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="about">About</Label>
          <Textarea className="min-h-24" id="about" name="about" defaultValue={profile.about} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="avatarUrl">Photo URL</Label>
          <Input className="h-11" id="avatarUrl" name="avatarUrl" defaultValue={profile.avatarUrl} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="coverUrl">Cover URL</Label>
          <Input className="h-11" id="coverUrl" name="coverUrl" defaultValue={profile.coverUrl} />
        </div>
        {error && <p className="col-span-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
        <Button
          type="submit"
          disabled={saving}
          className="col-span-full sm:justify-self-end h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5 text-white font-semibold!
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
