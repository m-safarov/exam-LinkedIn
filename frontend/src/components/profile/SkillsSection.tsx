// OWNER: DEV 1 — Profile skills chips section with add and remove actions.
"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Plus, ThumbsUp, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/useAuth"
import { addSkill, deleteSkill, toggleEndorsement } from "@/server/users.server.actions"
import type { User } from "@/types"

interface SkillForm {
  skill: string
}

interface SkillsSectionProps {
  profile: User
  isOwner: boolean
}

export default function SkillsSection({ profile, isOwner }: SkillsSectionProps) {
  const t = useTranslations("Profile")
  const errorText = useTranslations("Errors")
  const { user } = useAuth()
  const skills = profile.skills
  const endorsements = profile.endorsements ?? []
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<SkillForm>()

  const onSubmit = async (data: SkillForm) => {
    const message = await addSkill(data.skill)
    setError(message ?? "")
    if (message) return

    reset()
  }

  const handleDelete = async (item: string) => {
    setSaving(true)
    const message = await deleteSkill(item)
    setSaving(false)
    setError(message ?? "")
  }

  const handleEndorse = async (item: string) => {
    setSaving(true)
    const message = await toggleEndorsement(profile.id, item)
    setSaving(false)
    setError(message ?? "")
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">{t("skills")}</h2>
      {isOwner && skills.length === 0 && <p className="mt-2 text-sm text-black/60">{t("skillsEmpty")}</p>}
      <div className="mt-4 flex flex-wrap gap-2 empty:hidden">
        {skills.map((el) => (
          <Badge key={el} variant="outline" className="h-auto min-h-9 max-w-[100%] gap-1 rounded-full border-transparent bg-[#edf3f8] px-3 py-0 text-sm font-medium whitespace-normal wrap-anywhere text-black/90">
            {el}
            {isOwner && (
              <span className="ml-1 flex items-center gap-1 text-xs text-black/60">
                <ThumbsUp className="size-[14px]!" />
                {endorsements.filter((item) => item.skill === el).length}
              </span>
            )}
            {!isOwner && (
              <Button
                type="button"
                variant="ghost"
                aria-label={t("endorse", { name: el })}
                aria-pressed={endorsements.find((item) => item.skill === el && item.fromUserId === user?.id) !== undefined}
                disabled={saving}
                className="-mr-2 h-9 gap-1 rounded-full px-2 text-xs! text-black/60 hover:text-[#0a66c2] aria-pressed:text-[#0a66c2]"
                onClick={() => handleEndorse(el)}
              >
                <ThumbsUp />
                {endorsements.filter((item) => item.skill === el).length}
              </Button>
            )}
            {isOwner && (
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                aria-label={t("deleteSkill", { name: el })}
                disabled={saving}
                className="-mr-2 rounded-full text-black/60"
                onClick={() => handleDelete(el)}
              >
                <X className="size-[16px]" />
              </Button>
            )}
          </Badge>
        ))}
      </div>
      {isOwner && (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex items-end gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Label htmlFor="skill">{t("skill")}</Label>
            <Input className="h-10 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100 md:text-sm!" id="skill" aria-invalid={errors.skill !== undefined} {...register("skill", { required: errorText("Skill is required") })} />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
          >
            <Plus className="size-[24px]" />
            {t("add")}
          </Button>
        </form>
      )}
      {errors.skill && <p role="alert" className="mt-3 text-sm text-red-600">{errors.skill.message}</p>}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </Card>
  )
}
