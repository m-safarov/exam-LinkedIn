// OWNER: DEV 1 — Modal form for editing the current user's profile intro details.
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile } from "@/server/users.server.actions"
import type { UpdateProfilePayload, User } from "@/types"

interface EditProfileModalProps {
  profile: User
  onClose: () => void
}

export default function EditProfileModal({ profile, onClose }: EditProfileModalProps) {
  const t = useTranslations("Profile")
  const common = useTranslations("Common")
  const errorText = useTranslations("Errors")
  const [error, setError] = useState("")
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<UpdateProfilePayload>({
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      headline: profile.headline,
      location: profile.location,
      about: profile.about,
      avatarUrl: profile.avatarUrl,
      coverUrl: profile.coverUrl,
    },
  })

  const onSubmit = async (data: UpdateProfilePayload) => {
    const message = await updateProfile(data)
    if (message) return setError(message)

    toast.success(common("saved"))
    onClose()
  }

  return (
    <Modal open onClose={onClose} title={t("editIntro")}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 [&_input]:h-10 [&_:is(input,textarea)]:border-gray-300! [&_:is(input,textarea)]:text-base! md:[&_:is(input,textarea)]:text-sm!
        [&_:is(input,textarea)]:focus-visible:border-[#0a66c2]! [&_:is(input,textarea)]:focus-visible:ring-blue-100">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="firstName">{t("firstName")}</Label>
            <Input id="firstName" aria-invalid={errors.firstName !== undefined} {...register("firstName", { required: errorText("First name is required"), minLength: { value: 2, message: errorText("First name must be at least 2 characters") }, maxLength: { value: 50, message: errorText("First name must be at most 50 characters") } })} />
            {errors.firstName && <p role="alert" className="text-sm text-red-600">{errors.firstName.message}</p>}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="lastName">{t("lastName")}</Label>
            <Input id="lastName" aria-invalid={errors.lastName !== undefined} {...register("lastName", { required: errorText("Last name is required"), minLength: { value: 2, message: errorText("Last name must be at least 2 characters") }, maxLength: { value: 50, message: errorText("Last name must be at most 50 characters") } })} />
            {errors.lastName && <p role="alert" className="text-sm text-red-600">{errors.lastName.message}</p>}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="headline">{t("headline")}</Label>
          <Input id="headline" aria-invalid={errors.headline !== undefined} {...register("headline", { maxLength: { value: 100, message: errorText("Headline must be at most 100 characters") } })} />
          {errors.headline && <p role="alert" className="text-sm text-red-600">{errors.headline.message}</p>}
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="location">{t("location")}</Label>
          <Input id="location" {...register("location")} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Label htmlFor="about">{t("about")}</Label>
          <Textarea className="min-h-24" id="about" {...register("about")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="avatarUrl">{t("photoUrl")}</Label>
            <Input id="avatarUrl" {...register("avatarUrl")} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="coverUrl">{t("coverUrl")}</Label>
            <Input id="coverUrl" {...register("coverUrl")} />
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
  )
}
