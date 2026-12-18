// OWNER: DEV 1 — Profile skills chips section with add and remove actions.
"use client"

import { useTranslations } from "next-intl"
import { useState, type FormEvent } from "react"
import { Plus, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addSkill, deleteSkill } from "@/server/users.server.actions"

interface SkillsSectionProps {
  skills: string[]
  isOwner: boolean
}

export default function SkillsSection({ skills, isOwner }: SkillsSectionProps) {
  const t = useTranslations("Profile")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setSaving(true)
    const message = await addSkill(new FormData(form))
    setSaving(false)
    setError(message ?? "")
    if (message) return

    form.reset()
  }

  const handleDelete = async (item: string) => {
    setSaving(true)
    const message = await deleteSkill(item)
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
        <form onSubmit={handleSubmit} className="mt-4 flex items-end gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Label htmlFor="skill">{t("skill")}</Label>
            <Input className="h-10 border-gray-300! text-base! focus-visible:border-[#0a66c2]! focus-visible:ring-blue-100 md:text-sm!" id="skill" name="skill" required />
          </div>
          <Button
            type="submit"
            disabled={saving}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
          >
            <Plus className="size-[24px]" />
            {t("add")}
          </Button>
        </form>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </Card>
  )
}
